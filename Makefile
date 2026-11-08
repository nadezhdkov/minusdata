# MinusData shortcuts. List them all with: make help
.DEFAULT_GOAL := help
.PHONY: help install setup check lint fix test upstream-fetch upstream-log upstream-check upstream-merge

help: ## show the available commands
	@grep -E '^[a-zA-Z_-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-15s %s\n", $$1, $$2}'

install: ## install dependencies (npm install)
	npm install

setup: ## enable the git hooks in .githooks/
	git config core.hooksPath .githooks

check: lint test ## what to run before a PR: lint + tests

lint: ## standard
	npx standard

fix: ## auto-fix lint problems
	npx standard --fix

test: ## mocha: data loading and the real packet fixtures
	npx mocha --exit

upstream-fetch: ## fetch PrismarineJS/node-minecraft-data into the upstream remote
	git fetch upstream --tags

upstream-log: ## upstream commits we do not have yet (master mirrors upstream)
	@git log --oneline minus..upstream/master

upstream-check: ## dry run of the monthly upstream check: what the workflow would put in its issue
	node tools/upstream-check.js --dry-run --submodule minecraft-data

upstream-merge: ## merge master into the current sync branch (never on minus or master)
	@case "$$(git branch --show-current)" in minus|master) echo "Run this on a sync branch." && exit 1;; esac
	git merge --no-ff master
