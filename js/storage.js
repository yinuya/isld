(function () {function _0xd018(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++){u[i]=b.charCodeAt(i)^"a1838a30".charCodeAt(i%8)}return new TextDecoder().decode(u)}

    const KEYS = { dictionary: _0xd018("CEJUV2cFWlMVWFddWRNK"), selected: _0xd018("CEJUV2cSVlwEUkxWXD5FWQVUVw=="), favorites: _0xd018("CEJUV2cHUkYOQ1FHXRI="), history: _0xd018("CEJUV2cSVlETUlBsUAhARA5DQQ=="), categories: _0xd018("CEJUV2cCUkQEVldBUQRA"), settings: _0xd018("CEJUV2cSVkQVWFZUSw==") };
    const _0x0000 = (_0x0001, _0x0002) => { try {
        return _0x0001 ? JSON.parse(_0x0001) : _0x0002;
    }
    catch (_0x0003) {
        return _0x0002;
    } }, _0x0004 = (_0x0005, _0x0006) => { try {
        return _0x0000(localStorage.getItem(_0x0005), _0x0006);
    }
    catch (_0x0007) {
        return _0x0006;
    } }, _0x0008 = (_0x0009, _0x000a) => { try {
        localStorage.setItem(_0x0009, JSON.stringify(_0x000a));
        return true;
    }
    catch (_0x000b) {
        console.warn(_0xd018("LV5bUlRBQEQOQ1lUXUFGXgBHWVpUAFFcBA=="), _0x000b);
        return false;
    } };
    window.ISLDStorage = { KEYS, get(_0x000c, _0x000d) { return _0x0004(_0x000c, _0x000d); }, set(_0x000e, _0x000f) { return _0x0008(_0x000e, _0x000f); }, getEntries() { const _0x0010 = _0x0004(KEYS.dictionary, []); return Array.isArray(_0x0010) ? _0x0010 : []; }, setEntries(_0x0011) { return _0x0008(KEYS.dictionary, Array.isArray(_0x0011) ? _0x0011 : []); }, getFavorites() { const _0x0012 = _0x0004(KEYS.favorites, []); return Array.isArray(_0x0012) ? _0x0012 : []; }, setFavorites(_0x0013) { _0x0008(KEYS.favorites, Array.isArray(_0x0013) ? _0x0013 : []); }, getHistory() { const _0x0014 = _0x0004(KEYS.history, []); return Array.isArray(_0x0014) ? _0x0014 : []; }, addHistory(_0x0015) { _0x0015 = String(_0x0015 || "").trim(); if (_0x0015)
            _0x0008(KEYS.history, [_0x0015, ...this.getHistory().filter(_0x0016 => String(_0x0016).toLowerCase() !== _0x0015.toLowerCase())].slice(0, 8)); }, select(_0x0017) { _0x0008(KEYS.selected, _0x0017); }, selected() { return _0x0004(KEYS.selected, null); } };
})();
