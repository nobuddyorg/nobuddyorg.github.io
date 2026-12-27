terraform {
  required_version = "~> 1.13"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.30"
    }
  }
}

locals {
  # nobuddy.org
  zone_id = "98dc5ccbc5aa608fc477020345e68e84"

  # Subdomain => repository. Set the custom domain in the repository's Pages settings first, then add it here.
  # Only GitHub Pages sites: fair and gamegallery belong to their own repositories' infrastructure.
  pages_sites = {
    dice = "DiceBuddy"
  }

  records = merge(
    {
      for subdomain, repository in local.pages_sites : "${subdomain}.nobuddy.org" => {
        type    = "CNAME"
        content = "nobuddyorg.github.io"
        comment = "GitHub Pages: nobuddyorg/${repository}"
      }
    },
    {
      # Keeps the domain verified, so that no other GitHub account can claim a subdomain.
      "_github-pages-challenge-nobuddyorg.nobuddy.org" = {
        type    = "TXT"
        content = "\"dce6de6bddfab7fcced83882e707eb\""
        comment = "GitHub Pages domain verification for nobuddyorg; keep"
      }
    },
  )
}

# There is no stored state: every run looks up the records that exist and imports them.
data "cloudflare_dns_records" "existing" {
  for_each = local.records

  zone_id = local.zone_id
  type    = each.value.type
  name    = { exact = each.key }
}

import {
  for_each = {
    for name, found in data.cloudflare_dns_records.existing : name => found.result[0].id if length(found.result) > 0
  }

  to = cloudflare_dns_record.this[each.key]
  id = "${local.zone_id}/${each.value}"
}

resource "cloudflare_dns_record" "this" {
  for_each = local.records

  zone_id = local.zone_id
  name    = each.key
  type    = each.value.type
  content = each.value.content
  comment = each.value.comment
  ttl     = 1 # automatic
  proxied = false
}
