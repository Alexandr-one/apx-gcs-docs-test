# What is development

Ground Control is an open program: its [source code](https://github.com/uavos/apx-gcs) is on GitHub,
and anyone can read it, change it and add something. This section is for programmers who want to do
that. If you only fly, you do not need it.

## Where to begin

| I want to | Read | What to know |
| --- | --- | --- |
| Add a window, a button or a tool | [Making a plugin](plugins.md) | QML for a simple one, C++ for a big one |
| Understand how the program works inside | [How it works inside](architecture.md) | C++ and Qt |
| Build the program or fix an error in it | [Building from the source](contributing.md) | C++, CMake |
| Only get data from the program | [Data exchange](data-exchange.md) | Any language |

Begin with a plugin whenever you can. It is a separate file, so an update of Ground Control does not
erase your work.

## License

The program has the [LGPL v3](https://github.com/uavos/apx-gcs/blob/main/LICENSE) license. In short:
you may use and change it for free, also for business. If you give a changed program to others, give
them the source of your changes too. Read the license itself before you make a product.

## Questions

Write about errors and ideas to [Issues](https://github.com/uavos/apx-gcs/issues) on GitHub, or
[contact us](../contacts.md).
