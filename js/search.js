(function () {function _0xd00d(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++){u[i]=b.charCodeAt(i)^"a735c30c".charCodeAt(i%8)}return new TextDecoder().decode(u)}

    function _0x0000(_0x0001) { return String(_0x0001 ?? "").normalize(_0xd00d("L3F4cQ==")).toLocaleLowerCase().trim(); }
    window.ISLDSearch = {
        filter(_0x0002, _0x0003) { const _0x0004 = _0x0000(_0x0003); if (!_0x0004)
            return Array.isArray(_0x0002) ? _0x0002 : []; return (Array.isArray(_0x0002) ? _0x0002 : []).filter(_0x0005 => [_0x0005.title, _0x0005.type, _0x0005.language].some(_0x0006 => _0x0000(_0x0006).includes(_0x0004))); },
        renderHistory(_0x0007, _0x0008) { if (!_0x0007)
            return; _0x0007.replaceChildren(); const _0x0009 = window.ISLDStorage?.getHistory?.() || []; _0x0009.forEach(_0x000a => { const _0x000b = document.createElement(_0xd00d("A0JHQQxd")); _0x000b.type = _0xd00d("A0JHQQxd"); _0x000b.className = _0xd00d("CV5AQQxBSU4IQ1ZY"); _0x000b.textContent = _0x000a; _0x000b.addEventListener(_0xd00d("AltaVgg="), () => _0x0008(_0x000a)); _0x0007.appendChild(_0x000b); }); if (!_0x0009.length) {
            const _0x000c = document.createElement(_0xd00d("EkdSWw=="));
            _0x000c.className = _0xd00d("CV5AQQxBSU4EWkNBGg==");
            _0x000c.textContent = _0xd00d("OFhGR0NBVQAEWUcVEFZREQJfVkZDRFkPDRdSRRNWURFBX1ZHBh0=");
            _0x0007.appendChild(_0x000c);
        } }
    };
})();
