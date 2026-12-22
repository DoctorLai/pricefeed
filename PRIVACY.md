# Privacy policy

Last updated: 2026-12-22

pricefeed is open-source software that you run on your own server. This policy
covers the software and its [tutorial site](#tutorial-site).

## The software

pricefeed has no telemetry, analytics, or ads. It contacts only the services in
your configuration, and their operators see your server's IP address:

- **Exchanges.** pricefeed requests the STEEM price from each source listed in
  `exchanges`. If you set `CRYPTOCOMPARE_API_KEY`, it is sent only to
  CryptoCompare.
- **RPC nodes.** pricefeed sends signed transactions to a node listed in
  `rpc_nodes`. Your witness account name and price become a public, permanent
  record on the Steem blockchain.

The maintainer of this project runs some of these services, including the
`justyy.com` nodes in the sample configuration and the `cloudflare` price source.

Your private active key signs transactions on your server. pricefeed does not
send it or write it to the log.

## Tutorial site

The [tutorial](https://doctorlai.github.io/pricefeed/) is a static page on
GitHub Pages. GitHub handles requests under its
[privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
The page also loads two Google services, which receive your IP address, browser
details, and the page address:

- **Google Analytics** uses cookies to count visits. Opt out with the
  [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout).
- **Google AdSense** shows ads. Third-party vendors, including Google, use
  cookies to serve ads based on your prior visits to this and other websites.
  Google's advertising cookies enable it and its partners to serve ads based on
  those visits. Opt out of personalized advertising in
  [Google Ads Settings](https://adssettings.google.com/), or opt out of some
  third-party vendors' use of these cookies at
  [www.aboutads.info](https://www.aboutads.info/choices/).

See
[how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).

## Contact

Ask privacy questions in the
[issue tracker](https://github.com/DoctorLai/pricefeed/issues). Issues are
public, so never post your private key.
