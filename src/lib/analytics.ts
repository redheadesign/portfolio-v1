/** Portfolio interactions are not sent to an analytics service. */
export function trackEvent(event:string,properties?:Record<string,unknown>):void { void event; void properties }
