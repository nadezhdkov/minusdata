# Local environment

```bash
git clone https://github.com/nadezhdkov/minusdata.git && cd minusdata
git remote add upstream https://github.com/PrismarineJS/node-minecraft-data.git   # if missing
make install && make setup && make check
```

Needs Node.js >= 22 and npm. Installing takes about a minute (the data is about 500 MB). With npm 12, git dependencies
are blocked by default: add `allow-git=all` to your `.npmrc` (or pass `--allow-git=all`) and make sure `git` can read
the private repository (`gh auth setup-git`).
