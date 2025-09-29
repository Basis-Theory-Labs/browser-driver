terraform {
  required_providers {
    basistheory = {
      source  = "basis-theory/basistheory"
      version = ">= 3.0.0"
    }
  }
}

variable "BT_API_URL" {}
variable "BT_MANAGEMENT_API_KEY" {}
variable "EVERNOTE_ENCRYPTION_KEY" {}

provider "basistheory" {
  api_url = var.BT_API_URL
  api_key = var.BT_MANAGEMENT_API_KEY
}

resource "basistheory_reactor" "plain_reactor" {
  name = "Plain Reactor"
  code = file("src/reactors/plain.js")
}

resource "basistheory_reactor" "evernote_reactor" {
  name = "Evernote Reactor"
  code = file("src/reactors/evernote.js")
  configuration = {
    EVERNOTE_ENCRYPTION_KEY: var.EVERNOTE_ENCRYPTION_KEY
  }
}

resource "basistheory_application" "browser_application" {
  name = "Browser Application"
  type = "private"
  permissions = ["token:create", "reactor:invoke", "proxy:invoke"]
}

resource "basistheory_application_key" "browser_application_key" {
  application_id = basistheory_application.browser_application.id
}

output "bt_api_url" {
  value = var.BT_API_URL
}

output "browser_application_key" {
  value = basistheory_application_key.browser_application_key.key
  sensitive = true
}

output "plain_reactor_id" {
  value = basistheory_reactor.plain_reactor.id
}

output "evernote_reactor_id" {
  value = basistheory_reactor.evernote_reactor.id
}
