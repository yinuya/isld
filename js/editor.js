(function(){function _0xd030(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++){u[i]=b.charCodeAt(i)^"11d12b68".charCodeAt(i%8)}return new TextDecoder().decode(u)}
document.addEventListener(_0xd030("dX4pcl0MQl1fRSheUwZTXA=="), () => {
    const _0x0000 = _0x0001 => document.getElementById(_0x0001);
    let _0x0002 = [];
    const _0x0003 = !!(window.ISLD_DB && window.firebase && firebase.auth);
    _0x0000(_0xd030("UEQQWWIDWF1d")).classList.toggle(_0xd030("WVgAVVcM"), !_0x0003);
    _0x0000(_0xd030("VFUNRV0QZllfVAg=")).classList.add(_0xd030("WVgAVVcM"));
    if (!_0x0003) {
        _0x0000(_0xd030("UEQQWX8HRUtQVgE=")).textContent = _0xd030("d1gWVFADRV0RYiB6EgtFGF9eEBFTFFdRXVAGXVdMFntZVAdaEhtZTUMRDV9GB0RWVEVEUl0MWF1SRQ1eXEJXVlURAlhAB1RZQlRJUl0MUFFWHw5CHA==");
        _0x0000(_0xd030("XV4DWFwkWUpc")).querySelector(_0xd030("U0QQRV0MbUxIQQEMQRdUVVhFOQ==")).disabled = true;
    }
    const _0x0004 = _0x0003 ? firebase.auth() : null, _0x0005 = _0x0003 ? firebase.database() : null;
    function _0x0006(_0x0007, _0x0008) { _0x0000(_0x0007).textContent = _0x0008; }
    function _0x0009() { const _0x000a = _0x0000(_0xd030("VF8QQ0suX0tF")); _0x000a.innerHTML = ""; const _0x000b = (_0x0000(_0xd030("QlASVFYxU1lDUgw="))?.value || "").trim().toLocaleLowerCase(); const _0x000c = _0x0002.filter(_0x000d => [_0x000d.title, _0x000d.type, _0x000d.language, _0x000d.videoUrl].some(_0x000e => String(_0x000e || "").toLocaleLowerCase().includes(_0x000b))); if (_0x0000(_0xd030("VF8QQ0shWU1fRQ==")))
        _0x0000(_0xd030("VF8QQ0shWU1fRQ==")).textContent = _0x000b ? `${_0x000c.length} of ${_0x0002.length} entries` : `${_0x0002.length} entries`; if (!_0x000c.length) {
        const _0x000f = document.createElement(_0xd030("QQ=="));
        _0x000f.className = _0xd030("XEQQVFZCU1VBRR0cQAdFTV1FFw==");
        _0x000f.textContent = _0x000b ? _0xd030("f15EQlMUU1wRVApFQAtTSxFcBUVRChZBXkQWEUEHV0pSWUo=") : _0xd030("f15EQlMUU1wRVApFQAtTSxFIAUUc");
        _0x000a.append(_0x000f);
        return;
    } _0x000c.forEach(_0x0010 => { const _0x0011 = document.createElement(_0xd030("VVgS")); _0x0011.className = _0xd030("VF8QQ0tPRFdG"); const _0x0012 = document.createElement(_0xd030("VVgS")); const _0x0013 = document.createElement(_0xd030("QkUWXlwF")); _0x0013.textContent = _0x0010.title; const _0x0014 = document.createElement(_0xd030("QlwFXV4=")); _0x0014.textContent = _0x0010.type || _0xd030("Rl4WVQ=="); _0x0012.append(_0x0013, _0x0014); const _0x0015 = document.createElement(_0xd030("VVgS")); _0x0015.className = _0xd030("VF8QQ0tPV1tFWAtfQQ=="); const _0x0016 = document.createElement(_0xd030("U0QQRV0M")); _0x0016.className = _0xd030("Vl0FQkFPVE1FRQtf"); _0x0016.textContent = _0xd030("dFUNRQ=="); _0x0016.onclick = () => _0x001a(_0x0010); const _0x0017 = document.createElement(_0xd030("U0QQRV0M")); _0x0017.className = _0xd030("Vl0FQkFPVE1FRQtf"); _0x0017.textContent = _0xd030("dVQIVEYH"); _0x0017.onclick = async () => { if (!confirm(_0xd030("dVQIVEYHFtqxrQ==") + _0x0010.title + _0xd030("07H5Dg==")))
        return; try {
        await _0x0005.ref(_0xd030("VVgHRVsNWFlDSEs=") + _0x0010.id).remove();
        _0x0002 = _0x0002.filter(_0x0018 => _0x0018.id !== _0x0010.id);
        ISLDStorage.setEntries(_0x0002);
        _0x0009();
        _0x0006(_0xd030("QlASVH8HRUtQVgE="), _0xd030("dF8QQ0tCUl1dVBBUVkw="));
    }
    catch (_0x0019) {
        _0x0006(_0xd030("QlASVH8HRUtQVgE="), _0xd030("dVQIVEYHFl5QWAhUVlgW") + _0x0019.message);
    } }; _0x0015.append(_0x0016, _0x0017); _0x0011.append(_0x0012, _0x0015); _0x000a.append(_0x0011); }); }
    function _0x001a(_0x001b) { _0x0000(_0xd030("VF8QQ0srUg==")).value = _0x001b.id; _0x0000(_0xd030("VF8QQ0s2X0xdVA==")).value = _0x001b.title; _0x0000(_0xd030("VF8QQ0s2T0hU")).value = _0x001b.type || _0xd030("Rl4WVQ=="); _0x0000(_0xd030("VF8QQ0suV1ZWRAVWVw==")).value = _0x001b.language || _0xd030("dF8DXVsRXg=="); _0x0000(_0xd030("VF8QQ0s0X1xUXg==")).value = _0x001b.videoUrl || ""; _0x0000(_0xd030("V14WXHoHV1xYXwM=")).textContent = _0xd030("dFUNRRIHWExDSA=="); window.scrollTo({ top: _0x0000(_0xd030("VFUNRV0QZllfVAg=")).offsetTop - 20, behavior: _0xd030("QlwLXkYK") }); }
    function _0x001c() { _0x0000(_0xd030("VF8QQ0skWUpc")).reset(); _0x0000(_0xd030("VF8QQ0srUg==")).value = ""; _0x0000(_0xd030("VF8QQ0suV1ZWRAVWVw==")).value = _0xd030("dF8DXVsRXg=="); _0x0000(_0xd030("V14WXHoHV1xYXwM=")).textContent = _0xd030("cFUAEVMMFl1fRRZI"); }
    _0x0000(_0xd030("XV4DWFwkWUpc")).addEventListener(_0xd030("QkQGXFsW"), async (_0x001d) => { _0x001d.preventDefault(); _0x0006(_0xd030("UEQQWX8HRUtQVgE="), _0xd030("YlgDX1sMURhYX4axlA==")); try {
        await _0x0004.signInWithEmailAndPassword(_0x0000(_0xd030("XV4DWFwnW1lYXQ==")).value.trim(), _0x0000(_0xd030("XV4DWFwyV0tCRgtDVg==")).value);
        _0x0006(_0xd030("UEQQWX8HRUtQVgE="), _0xd030("YlgDX1cGFlFfHw=="));
    }
    catch (_0x001e) {
        _0x0006(_0xd030("UEQQWX8HRUtQVgE="), _0xd030("YlgDXx8LWBhXUA1dVwYMGA==") + _0x001e.message);
    } });
    _0x0004?.onAuthStateChanged(async (_0x001f) => { if (!_0x001f) {
        _0x0000(_0xd030("VFUNRV0QZllfVAg=")).classList.add(_0xd030("WVgAVVcM"));
        _0x0000(_0xd030("UEQQWWIDWF1d")).classList.remove(_0xd030("WVgAVVcM"));
        return;
    } _0x0000(_0xd030("UEQQWWIDWF1d")).classList.add(_0xd030("WVgAVVcM")); _0x0000(_0xd030("VFUNRV0QZllfVAg=")).classList.remove(_0xd030("WVgAVVcM")); try {
        const _0x0020 = await _0x0005.ref(_0xd030("VVgHRVsNWFlDSA==")).once(_0xd030("R1AIRFc="));
        _0x0002 = Object.values(_0x0020.val() || {});
        ISLDStorage.setEntries(_0x0002);
        _0x0009();
    }
    catch (_0x0021) {
        _0x0006(_0xd030("QlASVH8HRUtQVgE="), _0xd030("cl4RXVZCWFdFEQheUwYWSlRSC0NWEQwY") + _0x0021.message);
    } });
    _0x0000(_0xd030("QlgDX30XQg==")).addEventListener(_0xd030("Ul0NUlk="), () => _0x0004.signOut());
    _0x0000(_0xd030("Q1QXVEYkWUpc")).addEventListener(_0xd030("Ul0NUlk="), _0x001c);
    _0x0000(_0xd030("QlASVFYxU1lDUgw=")).addEventListener(_0xd030("WF8UREY="), _0x0009);
    _0x0000(_0xd030("VF8QQ0skWUpc")).addEventListener(_0xd030("QkQGXFsW"), async (_0x0022) => { _0x0022.preventDefault(); const title = _0x0000(_0xd030("VF8QQ0s2X0xdVA==")).value.trim(); const _0x0023 = _0x0000(_0xd030("VF8QQ0s0X1xUXg==")).value.trim(); if (!title || !_0x0023) {
        _0x0006(_0xd030("QlASVH8HRUtQVgE="), _0xd030("dF8QVEBCVxhFWBBdV0JXVlURBRFEA1pRVRESWFYHWRhkYygf"));
        return;
    } const id = _0x0000(_0xd030("VF8QQ0srUg==")).value || (_0xd030("WEIIHA==") + Date.now().toString(36)); const _0x0024 = { id, title, type: _0x0000(_0xd030("VF8QQ0s2T0hU")).value, language: _0x0000(_0xd030("VF8QQ0suV1ZWRAVWVw==")).value.trim() || _0xd030("dF8DXVsRXg=="), videoUrl: _0x0000(_0xd030("VF8QQ0s0X1xUXg==")).value.trim(), createdAt: _0x0002.find(_0x0025 => _0x0025.id === id)?.createdAt || new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString() }; try {
        await _0x0005.ref(_0xd030("VVgHRVsNWFlDSEs=") + id).set(_0x0024);
        _0x0002 = _0x0002.filter(_0x0026 => _0x0026.id !== id);
        _0x0002.unshift(_0x0024);
        ISLDStorage.setEntries(_0x0002);
        _0x0009();
        _0x001c();
        _0x0006(_0xd030("QlASVH8HRUtQVgE="), _0xd030("YlASVFZCQlcRdw1DVwBXS1QRNlRTDkJRXFREdVMWV1pQQgEf"));
    }
    catch (_0x0027) {
        _0x0006(_0xd030("QlASVH8HRUtQVgE="), _0xd030("YlASVBIEV1FdVAALEg==") + _0x0027.message);
    } });
    _0x0000(_0xd030("VEkUXkAWfEteXw==")).addEventListener(_0xd030("Ul0NUlk="), () => { const _0x0028 = new Blob([JSON.stringify(_0x0002, null, 2)], { type: _0xd030("UEEUXVsBV0xYXgoeWBFZVg==") }); const _0x0029 = document.createElement(_0xd030("UA==")); _0x0029.href = URL.createObjectURL(_0x0028); _0x0029.download = _0xd030("WEIIVR8GX1tFWAtfUxBPFltCC18="); _0x0029.click(); URL.revokeObjectURL(_0x0029.href); });
    _0x0000(_0xd030("WFwUXkAWfEteXw==")).addEventListener(_0xd030("UlkFX1UH"), async (_0x002a) => { const _0x002b = _0x002a.target.files[0]; if (!_0x002b)
        return; try {
        const _0x002c = JSON.parse(await _0x002b.text());
        if (!Array.isArray(_0x002c))
            throw Error(_0xd030("e2IrfxIPQ0tFEQdeXBZXUV8RBV8SA0RKUEhEXlRCU1ZFQw1UQUw="));
        for (const _0x002d of _0x002c) {
            if (!_0x002d.id || !_0x002d.title)
                throw Error(_0xd030("dEcBQ0tCRF1SXhZVEgxTXVVCRFhWQldWVREQWEYOUxY="));
            await _0x0005.ref(_0xd030("VVgHRVsNWFlDSEs=") + _0x002d.id).set(_0x002d);
        }
        const _0x002e = await _0x0005.ref(_0xd030("VVgHRVsNWFlDSA==")).once(_0xd030("R1AIRFc="));
        _0x0002 = Object.values(_0x002e.val() || {});
        ISLDStorage.setEntries(_0x0002);
        _0x0009();
        _0x0006(_0xd030("QlASVH8HRUtQVgE="), _0xd030("e2IrfxILW0heQxBUVkJCVxF3DUNXAFdLVB8="));
    }
    catch (_0x002f) {
        _0x0006(_0xd030("QlASVH8HRUtQVgE="), _0xd030("eFwUXkAWFl5QWAhUVlgW") + _0x002f.message);
    } _0x002a.target.value = ""; });
});
})();
