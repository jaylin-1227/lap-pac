function FindProxyForURL(url, host) {
    if (host === "www.google.com") {
        return "PROXY 10.171.228.127:3129";
    }
    return "PROXY 10.171.228.127:3128";
}
