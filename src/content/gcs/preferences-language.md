# Language

Ground Control is in English. The **Language** setting switches the menus, the buttons and the
messages to another language, if there is a translation for it on this computer.

![The Language setting](assets/preferences/language.webp)

## Choosing a language

1. Open **Preferences** and click the list next to **Language**.
2. Choose the language. **default** is English.
3. Restart the program.

The list shows the translation files the program has found. If there is only **default** in it,
there are no translations yet, but you can make one yourself.

## Adding a language

A translation is one file with the name of the language and the extension `.qm`. Here is how to
make a French one. For another language, put its code instead of `fr` everywhere: `de` for
German, `es` for Spanish.

You need the source code of Ground Control and two tools of Qt 6, `lupdate` and `lrelease`.

**1. Collect the texts of the program.** Take the source code of the version you use and make a
file with all its texts:

```
git clone --branch release-11.2.33 https://github.com/uavos/apx-gcs.git
cd apx-gcs
lupdate src -extensions cpp,h,qml -locations none \
    -source-language en -target-language fr -ts fr.ts
```

**2. Translate.** Open `fr.ts` in Qt Linguist or in a text editor. Write the translation of each
text and remove the `type="unfinished"` mark:

```
<message>
    <source>Preferences</source>
    <translation>Préférences</translation>
</message>
```

Keep the marks such as `%1` in the translation, the program puts values in their place. You do
not have to translate everything: a text without a translation stays in English.

**3. Make the file for the program:**

```
lrelease fr.ts -qm fr.qm
```

**4. Put `fr.qm` into the `Translations` folder** in `Documents/UAVOS`. If there is no such
folder, create it.

**5. Restart the program**, choose **fr** in **Language** and restart once more.

> [!NOTE]
> Leave the messages with the words error, warning, connected and disconnected in English. The
> program chooses the alarm sound by these words.

After an update of the program run the `lupdate` command again with the same `fr.ts`: the new texts
are added to the file, and your translations are kept.
