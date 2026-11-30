/** http(s) links leave the site: new tab, no opener. Paths, tel: and mailto: stay as they are. */
export const external = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});
