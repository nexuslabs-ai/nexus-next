.DEFAULT_GOAL := help

.PHONY: help setup dev storybook lime sodium build lint typecheck test verify tokens

help: ## Show available local commands
	@awk 'BEGIN{FS=":.*## "}/^[a-zA-Z0-9_-]+:.*## /{printf "  %-12s %s\n",$$1,$$2}' $(MAKEFILE_LIST)

setup: ## Install dependencies and the browser used by story tests
	pnpm install --frozen-lockfile
	pnpm exec playwright install chromium

dev: ## Run the existing Sodium identity lab
	pnpm dev

storybook: ## Run the shared React Storybook
	pnpm storybook

lime: ## Run Lime's lab
	pnpm lime:lab

sodium: ## Run the separate Sodium Storybook
	pnpm --filter @nexus-next/sodium storybook

build: ## Check tokens and build the active labs
	pnpm build

lint: ## Lint active source
	pnpm lint

typecheck: ## Typecheck the active systems and lab
	pnpm typecheck

test: ## Run pilot and Lime checks, then separate Sodium stories
	pnpm test
	pnpm test:sodium

verify: ## Run the local validation commands
	pnpm lint
	pnpm typecheck
	pnpm sodium-system:check
	$(MAKE) test
	pnpm build

tokens: ## Generate the shared Tailwind token output
	pnpm tokens:tailwind
