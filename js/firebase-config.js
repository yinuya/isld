(function(){function _0xd001(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++){u[i]=b.charCodeAt(i)^"2948d5f5".charCodeAt(i%8)}return new TextDecoder().decode(u)}
window.ISLD_FIREBASE_CONFIG = {
    apiKey: _0xd001("c3BOWTdMJFpRe3l7CE8wBntPBQ4qX1NDd3B2FVdPJGxISAd2O0A3"),
    authDomain: _0xd001("W0pYFQVFFgYCF1JRFlAEVEFcVUgUGwVaXw=="),
    databaseURL: _0xd001("Wk1ASBcPSRpbSlgVBUUWBgIUUF0CVBNZRhRGTABXSFNbS1FaBUYDXF0XV1cJ"),
    projectId: _0xd001("W0pYFQVFFgYC"),
    storageBucket: _0xd001("W0pYFQVFFgYCF1JRFlAEVEFcR0wLRwdSVxdVSBQ="),
    messagingSenderId: _0xd001("Cw4GCFEBVwALDwcB"),
    appId: _0xd001("AwMND1YFUwEDDA0OVwxcQldbDlwHB1AMCwkDWQZTVQwAWwwLVgxRAAA="),
    measurementId: _0xd001("dRRib1NyPwIDcmJs")
};
window.ISLD_FIREBASE_ENABLED = !!(window.firebase && window.ISLD_FIREBASE_CONFIG && window.ISLD_FIREBASE_CONFIG.apiKey);
if (window.ISLD_FIREBASE_ENABLED) {
    try {
        if (!firebase.apps.length)
            firebase.initializeApp(window.ISLD_FIREBASE_CONFIG);
        window.ISLD_DB = firebase.database();
    }
    catch (_0x0000) {
        console.warn(_0xd001("dFBGXQZUFVASUFpREFwHWVtDVUwNWggVR1dVTgVcClRQVVEC"), _0x0000);
    }
}
})();
