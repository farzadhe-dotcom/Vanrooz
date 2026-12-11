// Only a deliberately configured public address on the site's own domain is exposed.
export function publicContactEmail(value:unknown):string|null {
 if(typeof value!=="string")return null;
 const email=value.trim().toLowerCase();
 return /^[a-z0-9][a-z0-9._+-]{0,63}@parsivancouver\.com$/.test(email)?email:null;
}
