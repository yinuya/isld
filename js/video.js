(function(){function _0xd00c(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++){u[i]=b.charCodeAt(i)^"33a7056c".charCodeAt(i%8)}return new TextDecoder().decode(u)}
document.addEventListener(_0xd00c("d3wsdF9bQgZdRy1YUVFTBw=="), () => {
    const _0x0000 = ISLDStorage.selected(), _0x0001 = document.getElementById(_0xd00c("V1oCQ1laWAJBSjdeVFBZ")), _0x0002 = document.getElementById(_0xd00c("RVoFUl9wRBFcQQ==")), _0x0003 = document.getElementById(_0xd00c("VVIXWEJcQgZxRhVDX1s="));
    const _0x0004 = () => _0x0002?.classList.remove(_0xd00c("W1oFU1Vb"));
    document.getElementById(_0xd00c("UVICXHJAQhdcXQ=="))?.addEventListener(_0xd00c("UF8IVFs="), () => { let _0x0005 = _0xd00c("Wl0FUkgbXhdeXw=="); try {
        _0x0005 = sessionStorage.getItem(_0xd00c("WkANU29HUxdGQQ9oRUda")) || _0x0005;
    }
    catch (_0x0006) { } if (history.length > 1)
        history.back();
    else
        location.href = _0x0005; });
    if (!_0x0000) {
        document.getElementById(_0xd00c("RVoFUl9hXxdfVg==")).textContent = _0xd00c("fVxBQVlRUwwTQARbVVZCBlc=");
        _0x0004();
        if (_0x0003)
            _0x0003.disabled = true;
        return;
    }
    document.title = (_0x0000.title || _0xd00c("ZVoFUl8=")) + _0xd00c("E9HhoxB8ZS93EyBHQA==");
    document.getElementById(_0xd00c("RVoFUl9hXxdfVg==")).textContent = _0x0000.title || _0xd00c("Zl0VXkRZUwcTVg9DQkw=");
    if (_0x0000.videoUrl) {
        _0x0001.src = _0x0000.videoUrl;
        _0x0001.addEventListener(_0xd00c("VkETWEI="), _0x0004);
        _0x0001.load();
    }
    else
        _0x0004();
    const _0x0007 = () => { const _0x0008 = ISLDStorage.getFavorites(), _0x0009 = _0x0008.includes(_0x0000.id); _0x0003.textContent = _0x0009 ? _0xd00c("0avkF2JQWwxFVkFRQlpbQ1VSF1hCXEIGQA==") : _0xd00c("0avnF3FRUkNHXEFRUUNZEVpHBEQ="); _0x0003.setAttribute(_0xd00c("UkEIVh1FRAZAQART"), String(_0x0009)); };
    _0x0007();
    _0x0003?.addEventListener(_0xd00c("UF8IVFs="), () => { let _0x000a = ISLDStorage.getFavorites(); _0x000a = _0x000a.includes(_0x0000.id) ? _0x000a.filter(_0x000b => _0x000b !== _0x0000.id) : [..._0x000a, _0x0000.id]; ISLDStorage.setFavorites(_0x000a); _0x0007(); });
});
})();
