var api = "undefined" != typeof chrome ? chrome : browser;
function showAlert() {
    alert("Extension works only on facebook.com website!");
}
api.action.onClicked.addListener(function (e) {
    void 0 !== e.url && -1 != e.url.indexOf("facebook.com")
        ? (api.scripting.executeScript({
              target: { tabId: e.id },
              func: (e) => {
                  window.iconClicked = e;
              },
              args: [!0],
          }),
          api.scripting.executeScript({ target: { tabId: e.id }, files: ["jquery-3.5.1.min.js", "sendkeys-library.js", "contentscript.js"] }))
        : api.scripting.executeScript({ target: { tabId: e.id }, function: showAlert });
});
var _removeMemberWaitTimeout,
    _tabID = 0,
    _run = 0,
    _counter1 = 0,
    _counter2 = 0,
    _counter3 = 0,
    _counter4 = 0,
    _counter5 = 0,
    _counter6 = 0,
    _localBoolean1 = !1,
    _localBoolean2 = !1,
    _timeRequest = 0,
    _removeMemberWaitRestart = !1;
function cleanForceVars() {
    (_tabID = 0),
        (_run = 0),
        (_counter1 = 0),
        (_counter2 = 0),
        (_counter3 = 0),
        (_counter4 = 0),
        (_counter5 = 0),
        (_counter6 = 0),
        (_localBoolean1 = !1),
        (_localBoolean2 = !1),
        (_timeRequest = 0),
        api.storage.local.set(
            {
                _tabID: _tabID,
                _run: _run,
                _counter1: _counter1,
                _counter2: _counter2,
                _counter3: _counter3,
                _counter4: _counter4,
                _counter5: _counter5,
                _counter6: _counter6,
                _localBoolean1: _localBoolean1,
                _localBoolean2: _localBoolean2,
                _timeRequest: _timeRequest,
            },
            function () {}
        );
}
api.runtime.onMessage.addListener(function (e, t, o) {
    "getTabId" == e.type && o({ tabId: t.tab.id }),
        e.type &&
            "restartThis" == e.type &&
            (o({ return: !0 }),
            (_tabID = e.tabID),
            (_run = e.run),
            (_counter1 = e.counter1),
            (_counter2 = e.counter2),
            (_counter3 = e.counter3),
            (_counter4 = e.counter4),
            (_counter5 = e.counter5),
            (_counter6 = e.counter6),
            (_localBoolean1 = e.localBoolean1),
            (_localBoolean2 = e.localBoolean2),
            (_timeRequest = parseInt(Math.floor(Date.now() / 1e3))),
            api.storage.local.set(
                {
                    _tabID: _tabID,
                    _run: _run,
                    _counter1: _counter1,
                    _counter2: _counter2,
                    _counter3: _counter3,
                    _counter4: _counter4,
                    _counter5: _counter5,
                    _counter6: _counter6,
                    _localBoolean1: _localBoolean1,
                    _localBoolean2: _localBoolean2,
                    _timeRequest: _timeRequest,
                },
                function () {
                    api.tabs.reload(_tabID, { bypassCache: !0 });
                }
            )),
        e.type &&
            "removeMembers" == e.type &&
            (o({ return: !0 }),
            (_removeMemberWaitRestart = !1),
            setTimeout(function () {
                api.tabs.sendMessage(e.tabID, { type: "continueUnblockMembers", counter1: e.counter1, TotalClicksForAllTime: e.TotalClicksForAllTime, timeWait: e.timeout }),
                    (_removeMemberWaitTimeout = setTimeout(function () {
                        _removeMemberWaitRestart ||
                            (api.scripting.executeScript({
                                target: { tabId: e.tabID },
                                func: (e, t, o) => {
                                    (window.forceMemberRemove = e), (window._counter1 = t), (window._TotalClicksForAllTime = o);
                                },
                                args: [!0, e.counter1, e.TotalClicksForAllTime],
                            }),
                            api.scripting.executeScript({ target: { tabId: e.tabID }, files: ["jquery-3.5.1.min.js", "contentscript.js"] }));
                    }, 3e3));
            }, 2e3)),
        e.type && e.type.indexOf("removeMembersRestartedOK") > -1 && ((_removeMemberWaitRestart = !0), clearTimeout(_removeMemberWaitTimeout), o({ return: !0 }));
}),
    api.tabs.onUpdated.addListener(function (e, t, o) {
        api.storage.local.get({ _tabID: 0, _run: 0, _counter1: 0, _counter2: 0, _counter3: 0, _counter4: 0, _counter5: 0, _counter6: 0, _localBoolean1: !1, _localBoolean2: !1, _timeRequest: 0 }, function (n) {
            n &&
                ((_tabID = Number(n._tabID)),
                (_run = Number(n._run)),
                (_counter1 = Number(n._counter1)),
                (_counter2 = Number(n._counter2)),
                (_counter3 = Number(n._counter3)),
                (_counter4 = Number(n._counter4)),
                (_counter5 = Number(n._counter5)),
                (_counter6 = Number(n._counter6)),
                (_localBoolean1 = n._localBoolean1),
                (_localBoolean2 = n._localBoolean2),
                (_timeRequest = Number(n._timeRequest)),
                _tabID > 0 &&
                    "complete" === t.status &&
                    o.url.indexOf("facebook.com") > 0 &&
                    e == _tabID &&
                    (parseInt(Math.floor(Date.now() / 1e3)) - _timeRequest < 60 &&
                        ((_timeRequest = 0),
                        api.scripting.executeScript({
                            target: { tabId: o.id },
                            func: (e, t, o, n, r, c, a, u, _, i, l) => {
                                (window.forceLoad = e),
                                    (window._tabID = t),
                                    (window._run = o),
                                    (window._counter1 = n),
                                    (window._counter2 = r),
                                    (window._counter3 = c),
                                    (window._counter4 = a),
                                    (window._counter5 = u),
                                    (window._counter6 = _),
                                    (window._localBoolean1 = i),
                                    (window._localBoolean2 = l);
                            },
                            args: [!0, _tabID, _run, _counter1, _counter2, _counter3, _counter4, _counter5, _counter6, _localBoolean1, _localBoolean2],
                        }),
                        api.scripting.executeScript({ target: { tabId: o.id }, files: ["jquery-3.5.1.min.js", "sendkeys-library.js", "contentscript.js"] }),
                        cleanForceVars()),
                    setTimeout(function () {
                        cleanForceVars();
                    }, 3e3)));
        });
    });
var debugB = !1;
debugB && console.log("change this one in all extensions!");
var psThisScr = "gro";
function makeid(e) {
    for (var s = "", t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", r = 0; r < e; r++) s += t.charAt(Math.floor(62 * Math.random()));
    return s;
}
var _timeout1,
    scriptName = "gro",
    dateObj = new Date(),
    month = dateObj.getUTCMonth(),
    day = dateObj.getUTCDate(),
    installID = month + makeid(8) + day,
    _si1 = "https://www.invitelikecomment.com/license/",
    psnextcheck = 0,
    psfTr = 0,
    psexp = 0,
    psrenewCanc = 0,
    pslicID = "",
    psemailID = "",
    old_psemailID = "",
    psNotif1 = 0,
    psNotif2 = 0,
    psmessagelast = "",
    pserrorsQ = 0,
    pserrorsConn = 0,
    psscr = "",
    pstype = "",
    psdura = "",
    psactive = 0,
    psCurTimeStamp = parseInt(Math.floor(Date.now() / 1e3));
function checkTrial() {
    debugB && console.log("test tri");
    api.storage.sync.get({ firstRun: 0 }, function (e) {
        e &&
            (0 == Number(e.firstRun) &&
                fetch(_si1 + "v_tri?g=" + installID)
                    .then(function (e) {
                        return e.json();
                    })
                    .then(function (e) {
                        debugB && console.log(e),
                            (psCurTimeStamp = parseInt(Math.floor(Date.now() / 1e3))),
                            null != e && (debugB && console.log("ANS:" + e.result), "OK" == e.result || ("NO" == e.result && api.storage.sync.set({ psfTr: -1 }, function () {})));
                    }),
            api.storage.sync.set({ firstRun: 1 }, function () {}));
    });
}
function loadVarsAndCheckLic1() {
    api.storage.sync.get(
        { psnextcheck: 0, psfTr: 0, psexp: 0, psrenewCanc: 0, pslicID: "", psemailID: "", psNotif1: 0, psNotif2: 0, psmessagelast: "", pserrorsQ: 0, pserrorsConn: 0, psscr: "", pstype: "", psdura: "", psactive: 0 },
        function (e) {
            e &&
                ((psnextcheck = Number(e.psnextcheck)),
                (psfTr = Number(e.psfTr)),
                (psexp = Number(e.psexp)),
                (psrenewCanc = Number(e.psrenewCanc)),
                (pslicID = e.pslicID),
                (psemailID = e.psemailID),
                (old_psemailID = psemailID),
                (psNotif1 = Number(e.psNotif1)),
                (psNotif2 = Number(e.psNotif2)),
                (psmessagelast = e.psmessagelast),
                (pserrorsQ = Number(e.pserrorsQ)),
                (pserrorsConn = Number(e.pserrorsConn)),
                (psscr = e.psscr),
                (pstype = e.pstype),
                (psdura = e.psdura),
                (psactive = Number(e.psactive)),
                (psCurTimeStamp = parseInt(Math.floor(Date.now() / 1e3))),
                20 == pslicID.length && ((0 != psexp && psCurTimeStamp > psexp) || (0 != psnextcheck && psCurTimeStamp > psnextcheck) || psnextcheck - psCurTimeStamp > 7884e3) && checkLicns(0));
        }
    );
}
api.runtime.onInstalled.addListener(function (e) {
    var s = "unknown";
    try {
        s = api.runtime.getManifest().version;
    } catch (e) {}
    "install" === e.reason &&
        api.storage.sync.set({ installID: installID }, function () {
            (_timeout1 = setTimeout(function () {
                checkTrial();
            }, 1e4)),
                api.tabs.create({ url: "https://www.invitelikecomment.com/en/new-install?version=" + s + "&s=" + scriptName + "&g=" + installID });
        });
}),
    api.alarms.onAlarm.addListener(function (e) {
        e && "VerifyL" == e.name && loadVarsAndCheckLic1();
    }),
    api.alarms.create("VerifyL", { delayInMinutes: 1 });
var replyResult = "",
    licVerifTabId = 0;
function resLicB() {
    (psnextcheck = 0), (psexp = 0), (psrenewCanc = 0), (pslicID = ""), (psemailID = ""), (psNotif1 = 1), (psNotif2 = 0), (psmessagelast = ""), (pserrorsQ = 0), (pserrorsConn = 0), (psscr = ""), (pstype = ""), (psdura = ""), (psactive = 0);
}
function checkLicns(e) {
    psCurTimeStamp = parseInt(Math.floor(Date.now() / 1e3));
    var s = "";
    ("" == psemailID && old_psemailID == psemailID) || (s = "&em=" + psemailID + "&psNotif1=" + psNotif1 + "&psNotif2=" + psNotif2),
        debugB && (console.log(pserrorsConn), console.log(_si1)),
        fetch(_si1 + "v_lic?l=" + pslicID + "&id=" + api.runtime.id + "&curSc=" + psThisScr + s)
            .then(function (e) {
                return e.json();
            })
            .then(function (s) {
                debugB && (console.log("LICENSE HERE:"), console.log(s)),
                    null != s
                        ? ((psnextcheck = psCurTimeStamp + 57600),
                          s.result && (replyResult = s.result),
                          "DB problems" == s.result || "ERROR" == s.result || "Invalid Code" == s.result || "SENT" == s.result
                              ? psErrorRetrivingInfo(s.message)
                              : "OK" == s.result
                              ? (s.exp && (psexp = parseInt(s.exp)),
                                s.message && (psmessagelast = s.message),
                                (pserrorsQ = 0),
                                (pserrorsConn = 0),
                                s.scr && (psscr = s.scr),
                                s.rCanc && (psrenewCanc = parseInt(s.rCanc)),
                                s.typ && (pstype = s.typ),
                                s.dur && (psdura = s.dur),
                                (psactive = 1),
                                s.em && ((psemailID = s.em), (old_psemailID = psemailID)),
                                s.psNotif1 && (psNotif1 = parseInt(s.psNotif1)),
                                s.psNotif2 && (psNotif2 = parseInt(s.psNotif2)),
                                (psnextcheck = psexp - psCurTimeStamp > 121e4 ? psCurTimeStamp + 259200 : psCurTimeStamp > psexp ? psCurTimeStamp + 10800 : 1 == psrenewCanc ? psexp + 600 : psexp + 57600),
                                saveLicSettings(),
                                (psnextcheck - psCurTimeStamp + 1) / 60 > 1 && (psnextcheck - psCurTimeStamp + 1) / 60 < 1e4 && api.alarms.create("VerifyL", { delayInMinutes: Math.ceil((psnextcheck - psCurTimeStamp + 1) / 60) }))
                              : "NO" == s.result
                              ? ((psnextcheck = pserrorsQ > 2 ? psCurTimeStamp + 2592e3 : psCurTimeStamp + 86400),
                                pserrorsQ++,
                                (pserrorsConn = 0),
                                s.exp && (psexp = parseInt(s.exp)),
                                s.message && (psmessagelast = s.message),
                                s.scr && (psscr = s.scr),
                                s.rCanc && (psrenewCanc = parseInt(s.rCanc)),
                                s.typ && (pstype = s.typ),
                                s.dur && (psdura = s.dur),
                                (psactive = 0),
                                s.em && ((psemailID = s.em), (old_psemailID = psemailID)),
                                s.psNotif1 && (psNotif1 = parseInt(s.psNotif1)),
                                s.psNotif2 && (psNotif2 = parseInt(s.psNotif2)),
                                saveLicSettings(),
                                (psnextcheck - psCurTimeStamp + 1) / 60 > 1 && (psnextcheck - psCurTimeStamp + 1) / 60 < 1e4 && api.alarms.create("VerifyL", { delayInMinutes: Math.ceil((psnextcheck - psCurTimeStamp + 1) / 60) }))
                              : "CNP" == s.result &&
                                ((psnextcheck = psCurTimeStamp + 172800),
                                pserrorsQ++,
                                s.message && (psmessagelast = s.message),
                                pserrorsQ % 10 == 0 && resLicB(),
                                (psactive = 0),
                                debugB && console.log("TTT1"),
                                saveLicSettings(),
                                (psnextcheck - psCurTimeStamp + 1) / 60 > 1 && (psnextcheck - psCurTimeStamp + 1) / 60 < 1e4 && api.alarms.create("VerifyL", { delayInMinutes: Math.ceil((psnextcheck - psCurTimeStamp + 1) / 60) })))
                        : psErrorRetrivingInfo("We were not able to connect to the server"),
                    1 == e && 0 != licVerifTabId
                        ? api.tabs.sendMessage(licVerifTabId, { code: "getLicVarFromBackgroundEMAILrestoreOLD", result: replyResult, message: psmessagelast })
                        : 2 == e &&
                          0 != licVerifTabId &&
                          api.tabs.sendMessage(licVerifTabId, {
                              code: "getLicVarFromBackgroundOLD",
                              psexp: psexp,
                              psrenewCanc: psrenewCanc,
                              pslicID: pslicID,
                              psemailID: psemailID,
                              psNotif1: psNotif1,
                              psNotif2: psNotif2,
                              psmessagelast: psmessagelast,
                              psscr: psscr,
                              pstype: pstype,
                              psdura: psdura,
                              psactive: psactive,
                          });
            })
            .catch(function () {
                console.log("Error connecting to web server. Please check your Internet connection and try again. (F1)");
            });
}
function psErrorRetrivingInfo(e) {
    (psnextcheck = 3 == pserrorsQ ? parseInt(Math.floor(Date.now() / 1e3)) + 86400 : parseInt(Math.floor(Date.now() / 1e3)) + 1800), (psmessagelast = e), pserrorsConn++, pserrorsQ++, saveLicSettings();
}
function saveLicSettings() {
    pslicID.indexOf("@") > 0 && (pslicID = ""),
        api.storage.sync.set(
            {
                psnextcheck: psnextcheck,
                psexp: psexp,
                psrenewCanc: psrenewCanc,
                pslicID: pslicID,
                psemailID: psemailID,
                psNotif1: psNotif1,
                psNotif2: psNotif2,
                psmessagelast: psmessagelast,
                pserrorsQ: pserrorsQ,
                pserrorsConn: pserrorsConn,
                psscr: psscr,
                pstype: pstype,
                psdura: psdura,
                psactive: psactive,
            },
            function () {}
        );
}
api.runtime.onMessage.addListener(function (e, s, t) {
    e.mode &&
        "vLic" == e.mode &&
        ((licVerifTabId = 0),
        api.alarms.clear("VerifyL"),
        debugB && console.log("here:" + e.pslicID),
        e.pslicID && (pslicID = e.pslicID),
        void 0 !== e.psemailID && null !== e.psemailID && ((old_psemailID = psemailID), (psemailID = e.psemailID)),
        void 0 !== e.psNotif1 && null !== e.psNotif1 && (psNotif1 = Number(e.psNotif1)),
        void 0 !== e.psNotif2 && null !== e.psNotif2 && (psNotif2 = Number(e.psNotif2)),
        debugB && console.log("psNotif2=" + psNotif2),
        debugB && console.log("QQ1"),
        (replyResult = ""),
        e.pslicID.indexOf("@") > 0 ? checkLicns(1) : checkLicns(2),
        (licVerifTabId = s.tab.id),
        t({ result: "Wait" })),
        e.mode && "resLic" == e.mode && (resLicB(), saveLicSettings(), t({ result: !0 }));
});