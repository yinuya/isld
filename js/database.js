(function () {function _0xd00f(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++){u[i]=b.charCodeAt(i)^"775ee785".charCodeAt(i%8)}return new TextDecoder().decode(u)}

    const sample = [{ id: _0xd00f("U1JYCkhfXVlbWA=="), title: _0xd00f("f1JZCQo="), type: _0xd00f("QFhHAQ=="), videoUrl: "", language: _0xd00f("cllSCQxEUA=="), createdAt: _0xd00f("BQcHU0gGChgGBA=="), demo: true }, { id: _0xd00f("U1JYCkhDUFRZXBgcCkI="), title: _0xd00f("Y19UCw4XQVpC"), type: _0xd00f("R19HBBZS"), videoUrl: "", language: _0xd00f("cllSCQxEUA=="), createdAt: _0xd00f("BQcHU0gGChgGBA=="), demo: true }, { id: _0xd00f("U1JYCkhfV0IaVkcASE5XQA=="), title: _0xd00f("f1hCRQRFXRVOWEBa"), type: _0xd00f("RFJbEQBZW1A="), videoUrl: "", language: _0xd00f("cllSCQxEUA=="), createdAt: _0xd00f("BQcHU0gGChgGBA=="), demo: true }, { id: _0xd00f("U1JYCkhRWVheW0w="), title: _0xd00f("cVZYDAlO"), type: _0xd00f("QFhHAQ=="), videoUrl: "", language: _0xd00f("cllSCQxEUA=="), createdAt: _0xd00f("BQcHU0gGChgGBA=="), demo: true }];
    const _0x0000 = _0x0001 => !_0x0001 || typeof _0x0001 !== _0xd00f("WFVfAAZD") ? [] : Object.entries(_0x0001).map(([k, v]) => !v || typeof v !== _0xd00f("WFVfAAZD") || typeof v.title !== _0xd00f("RENHDAtQ") || !v.title.trim() ? null : { ...v, id: String(v.id || k), type: v.type || _0xd00f("QFhHAQ=="), language: v.language || _0xd00f("cllSCQxEUA=="), videoUrl: v.videoUrl || "" }).filter(Boolean);
    window.ISLDDatabase = { async init() { let _0x0002 = ISLDStorage.getEntries(); if (!_0x0002.length) {
            _0x0002 = sample;
            ISLDStorage.setEntries(_0x0002);
        } if (window.ISLD_DB) {
            try {
                const _0x0003 = await ISLD_DB.ref(_0xd00f("U15WEQxYVlRFTg==")).once(_0xd00f("QVZZEAA=")), _0x0004 = _0x0000(_0x0003.val());
                if (_0x0004.length) {
                    ISLDStorage.setEntries(_0x0004);
                    return _0x0004;
                }
            }
            catch (_0x0005) {
                console.warn(_0xd00f("cV5HAAdWS1AXRVAEARdeVF5bUAFeF01GXllSRQlYW1RbF1YEBl9d"), _0x0005);
            }
        } return _0x0002; }, async refresh() { if (!window.ISLD_DB)
            return ISLDStorage.getEntries(); const _0x0006 = await ISLD_DB.ref(_0xd00f("U15WEQxYVlRFTg==")).once(_0xd00f("QVZZEAA=")), _0x0007 = _0x0000(_0x0006.val()); if (_0x0007.length)
            ISLDStorage.setEntries(_0x0007); return _0x0007.length ? _0x0007 : ISLDStorage.getEntries(); }, saveLocal(_0x0008) { const _0x0009 = ISLDStorage.getEntries(), _0x000a = _0x0009.findIndex(_0x000b => _0x000b.id === _0x0008.id); if (_0x000a >= 0)
            _0x0009[_0x000a] = _0x0008;
        else
            _0x0009.unshift(_0x0008); ISLDStorage.setEntries(_0x0009); return _0x0009; }, async upsert(_0x000c) { if (!_0x000c?.id || !_0x000c?.title)
            throw Error(_0xd00f("cllBFxwXVlBSU0ZFBFkYfHMXVAsBF0xcQ1tQSw==")); if (!window.ISLD_DB)
            throw Error(_0xd00f("cV5HAAdWS1AXXkZFC1hMFVRYWwsAVExQUxk=")); await ISLD_DB.ref(_0xd00f("U15WEQxYVlRFTho=") + _0x000c.id).set(_0x000c); this.saveLocal(_0x000c); return _0x000c; }, async remove(_0x000d) { if (window.ISLD_DB)
            await ISLD_DB.ref(_0xd00f("U15WEQxYVlRFTho=") + _0x000d).remove(); ISLDStorage.setEntries(ISLDStorage.getEntries().filter(_0x000e => _0x000e.id !== _0x000d)); }, sample };
})();
