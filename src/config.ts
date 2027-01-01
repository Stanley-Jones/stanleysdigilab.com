export const site = {
  name: 'Stanley’s DigiLab',
  url: 'https://stanleysdigilab.com',
  /** The studio's public address: the only place to change it. Empty = the contact section shows a "missing" note. */
  contactEmail: 'contact@stanleysdigilab.com',
  /** True once a real message to contactEmail has arrived. Set it back to false when the address changes. */
  mailboxTested: true,
  /** Public since 2027-01-01. Set to false to hide every page from search engines. */
  launch: true,
};
/** Indexing needs the launch switch and a working mailbox. */
export const indexable = site.launch && site.mailboxTested && site.contactEmail !== '';
