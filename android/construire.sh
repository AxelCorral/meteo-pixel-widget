#!/bin/bash
# Fabrique build/meteo-pixel.apk (Git Bash). Outils : D:/Outils-Android (Java 17, kit Android 35)
set -e; cd "$(dirname "$0")"
O=D:/Outils-Android; T=$O/sdk/build-tools/35.0.1; A=$O/sdk/platforms/android-35/android.jar; J=$O/jdk/bin; export JAVA_HOME='D:\Outils-Android\jdk'
node donnees.mjs; node textes.mjs
mkdir -p build; rm -rf build/*; mkdir build/classes build/dex
$T/aapt2 compile --dir res -o build/res.zip
$T/aapt2 link -I $A --manifest AndroidManifest.xml -A assets --java build/gen -o build/base.apk build/res.zip
$J/javac -encoding UTF-8 -Xlint:-options -source 11 -target 11 -classpath $A -d build/classes $(find src build/gen -name '*.java')
(cd build/classes && $J/jar cf ../classes.jar .)
$J/java -cp $T/lib/d8.jar com.android.tools.r8.D8 --release --min-api 26 --lib $A --output build/dex build/classes.jar
cp build/base.apk build/tout.apk; (cd build/dex && $J/jar uf ../tout.apk classes.dex)
$T/zipalign -f 4 build/tout.apk build/aligne.apk
# La clé reste sur ce PC : sans elle, plus de mise à jour possible de l'app chez les gens
if [ ! -f signature/meteo-pixel.jks ]; then
  node -e 'process.stdout.write(require("crypto").randomBytes(24).toString("hex"))' > signature/mot-de-passe.txt
  $J/keytool -genkeypair -keystore signature/meteo-pixel.jks -alias meteo -keyalg RSA -keysize 3072 -validity 12000 -dname "CN=Meteo pixel" -storepass:file signature/mot-de-passe.txt 2>/dev/null
fi
$J/java -jar $T/lib/apksigner.jar sign --ks signature/meteo-pixel.jks --ks-pass file:signature/mot-de-passe.txt --out build/meteo-pixel.apk build/aligne.apk
$J/java -jar $T/lib/apksigner.jar verify --print-certs build/meteo-pixel.apk | head -2; ls -la build/meteo-pixel.apk
