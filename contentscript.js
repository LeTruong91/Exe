var showEndNotifOnly2,
    api = "undefined" != typeof chrome ? chrome : browser,
    debug = 0,
    myTestV = 0,
    fixEmail_cmarsh = 0,
    delayBeforeNotifOtherTabSec = 6e4;
function getElem(e, t) {
    if (t) {
        if ($(e).not(t).length > 0) return $(e).not(t);
        try {
            if ($("iframe").first().contents().find(e).not(t).length > 0)
                return $("iframe").first().contents().find(e).not(t);
            if ($("iframe").last().contents().find(e).not(t).length > 0)
                return $("iframe").last().contents().find(e).not(t);
        } catch (e) {}
    } else {
        if ($(e).length > 0) return $(e);
        try {
            if ($("iframe").first().contents().find(e).length > 0) return $("iframe").first().contents().find(e);
            if ($("iframe").last().contents().find(e).length > 0) return $("iframe").last().contents().find(e);
        } catch (e) {}
    }
    return t ? $(e).not(t) : $(e);
}
"undefined" != typeof showEndNotifOnly && showEndNotifOnly && (showEndNotifOnly2 = !0);
var FPa = !1,
    verFree = !1,
    verType = 0,
    verAlwaysFree = !1,
    verAlwaysType = 0,
    scriptJustStopped = !1;
myTestV > 0 && ((verAlwaysFree = !0), (verAlwaysType = myTestV)),
    "kleljlflfamihgckcfgopmcnjdpdjpcn" == api.runtime.id && ((verAlwaysFree = !0), (verAlwaysType = 1)),
    "inlfpmlalpekkmpnejggchpkfhocpdpl" == api.runtime.id && ((verAlwaysFree = !0), (verAlwaysType = 2));
var fbGroupLocalTextsArray = {
        en: {
            lan: "en",
            deleteOwnPost: ["Delete post"],
            deletePost: ["Remove post"],
            deletePost2: ["Delete"],
            deleteConfirm1: ["Delete"],
            deleteConfirm2: ["Confirm"],
            ok: ["OK"],
        },
        de: {
            lan: "de",
            deleteOwnPost: ["Beitrag löschen"],
            deletePost: ["Beitrag entfernen"],
            deleteConfirm1: ["Löschen"],
            deleteConfirm2: ["Bestätigen"],
            ok: ["OK"],
        },
        es: {
            lan: "es",
            deleteOwnPost: ["Eliminar publicación"],
            deletePost: ["Eliminar publicación"],
            deleteConfirm1: ["Eliminar"],
            deleteConfirm2: ["Confirmar"],
            ok: ["OK"],
        },
        fr: {
            lan: "fr",
            deleteOwnPost: ["Supprimer la publication"],
            deletePost: ["Supprimer la publication"],
            deleteConfirm1: ["Supprimer"],
            deleteConfirm2: ["Confirmer"],
            ok: ["OK"],
        },
        it: {
            lan: "it",
            deleteOwnPost: ["Elimina post"],
            deletePost: ["Rimuovi il post"],
            deleteConfirm1: ["Elimina"],
            deleteConfirm2: ["Conferma"],
            ok: ["OK"],
        },
        pl: {
            lan: "pl",
            deleteOwnPost: ["Usuń post"],
            deletePost: ["Usuń postUsuń"],
            deleteConfirm1: ["Usuń"],
            deleteConfirm2: ["Potwierdź"],
            ok: ["OK"],
        },
        pt: {
            lan: "pt",
            deleteOwnPost: ["Excluir publicação"],
            deletePost: ["Remover publicação"],
            deleteConfirm1: ["Excluir"],
            deleteConfirm2: ["Confirmar"],
            ok: ["OK"],
        },
        ru: {
            lan: "ru",
            deleteOwnPost: ["Удалить публикацию"],
            deletePost: ["Удалить публикацию"],
            deleteConfirm1: ["Удалить"],
            deleteConfirm2: ["Подтвердить"],
            ok: ["OK"],
        },
        vi: {
            lan: "vi",
            deleteOwnPost: ["Xóa bài viết"],
            deletePost: ["Gỡ bài viết"],
            deletePost2: ["Xóa"],
            deleteConfirm1: ["Xóa"],
            deleteConfirm2: ["Xác nhận"],
            ok: ["OK"],
        },
    },
    currentFbLang = "",
    scrollingNewDesignClassDef = ".xb57i2i.xkhd6sd",
    scrollingNewDesignClass = ".xb57i2i.xkhd6sd",
    newFBinviteDesignFromSourceCode = !1;
function isThisNewFbDesign2020() {
    return (
        1 != $("#pagelet_bluebar").length &&
        ("" != newFBinviteDesignFromSourceCode ||
            (getElem("html").length > 0 &&
                ((getElem("html").attr("dir") && "ltr" == getElem("html").attr("dir")) ||
                    (getElem("body").attr("dir") && "ltr" == getElem("body").attr("dir"))) &&
                (newFBinviteDesignFromSourceCode = !0)),
        newFBinviteDesignFromSourceCode)
    );
}
function getCurrentFbLang() {
    if ("" !== currentFbLang) return currentFbLang;
    {
        const e = getElem("html");
        if (e.length > 0 && e.attr("lang") && e.attr("lang").replace("-", "").length > 1) {
            const t = e.attr("lang").toLowerCase().replace("-", ""),
                r = t.slice(0, 2);
            (currentFbLang = r),
                ("en" !== t && "en" !== r) || (1 === getElem("body.Locale_es_LA").length && (currentFbLang = "es")),
                1 === getElem("body.Locale_ar_AR").length && (currentFbLang = "ar"),
                1 === getElem("body.Locale_zh_HK").length && (currentFbLang = "zh-Hanh");
        }
        return currentFbLang;
    }
}
var alertWeDontHaveLocal = !0;
function getLocalizedPhrase(e, t) {
    if ((void 0 === t && (t = 0), fbGroupLocalTextsArray[getCurrentFbLang()])) {
        if (fbGroupLocalTextsArray[getCurrentFbLang()][e])
            return fbGroupLocalTextsArray[getCurrentFbLang()][e][t]
                ? fbGroupLocalTextsArray[getCurrentFbLang()][e][t].toLowerCase()
                : fbGroupLocalTextsArray[getCurrentFbLang()][e][0].toLowerCase();
        if (
            (console.log("we don't have localization for " + getCurrentFbLang() + " lang and " + e + " text."),
            fbGroupLocalTextsArray.en[e])
        )
            return fbGroupLocalTextsArray.en[e][t]
                ? fbGroupLocalTextsArray.en[e][t].toLowerCase()
                : fbGroupLocalTextsArray.en[e][0].toLowerCase();
    } else {
        if (
            (alertWeDontHaveLocal &&
                ("" == getCurrentFbLang()
                    ? stopScript(
                          "<b><span style='color:red'>Attention! Facebook doesn't show your language in the html parameter, this is a Facebook bug, report it to Facebook. Example: if you use Spanish - it is broken, and you should use Spanish (Spain) instead.</span> Meanwhile use Facebook in English or other languages to make it work!:)</b><br><br>"
                      )
                    : stopScript(
                          "<b><span style='color:red'>Attention! We do not have localization for your language.</span> Please, change the language of Facebook to English to make it work!:)</b><br><br>"
                      ),
                (alertWeDontHaveLocal = !1)),
            fbGroupLocalTextsArray.en[e])
        )
            return fbGroupLocalTextsArray.en[e][t]
                ? fbGroupLocalTextsArray.en[e][t].toLowerCase()
                : fbGroupLocalTextsArray.en[e][0].toLowerCase();
        console.log("we don't have localization for 'en' lang and " + e + " text.");
    }
    return e.toLowerCase();
}
if (document.location.href.indexOf("facebook.com") > -1 && !showEndNotifOnly2) {
    var scriptIsRunning,
        notif_other_tab,
        _timer,
        TotalClicksForAllTime,
        FirstInstalled,
        reviewLeft,
        temporaryPro,
        p4_1,
        p4_2,
        tab4_auto_restart,
        tab4_auto_restart_minutes,
        tab4_limit_per_run,
        tab4_posts_exclusion,
        tab4_posts_exclusion_text,
        tab4_posts_ignoreByLike,
        tab4_posts_ignoreByLikeQ,
        tab4_posts_ignoreByMoreLess,
        counter1,
        counter2,
        counter3,
        counter4,
        counter5,
        counter6,
        fb_limit = 490,
        dateObj = new Date(),
        month = dateObj.getUTCMonth() + 1,
        day = dateObj.getUTCDate(),
        year = dateObj.getUTCFullYear(),
        RamMessageInfo = "",
        ignoreTemporaryAdminList = new Array(),
        approvePosts = !1,
        declinePosts = !1,
        enableFeaturesNames = new Array(),
        needToElaborateTab3 = !1,
        tab4_posts_exclusion_textArr = Array(),
        unblockMembersWorkingNow = !1,
        tab8MembersRestartAfterReload = !1,
        clickButtonFromMenu = !1,
        declineAndBlockNowVar = !1,
        obj = {};
    var inputs1,
        inputs2,
        inputs3,
        inputs4,
        inputs5,
        iElem,
        iNr,
        psfTr,
        pslicID,
        psemailID,
        psNotif1,
        psNotif2,
        psexp,
        psrenewCanc,
        psmessagelast,
        psscr,
        pstype,
        psdura,
        psactive,
        pswork,
        psCurRunType,
        installID,
        psTimerSaveButton,
        psels,
        notifTimerRelease,
        tab_ID,
        OLDcounter1 = 0,
        OLDcounter2 = 0,
        OLDcounter3 = 0,
        OLDcounter4 = 0,
        OLDcounter5 = 0,
        OLDcounter6 = 0,
        localBoolean1 = !1,
        localBoolean2 = !1,
        localBoolean3 = !1,
        local_counter1 = 0,
        local_counter2 = 0,
        local_counter3 = 0,
        local_counter4 = 0,
        local_counter5 = 0,
        local_counter6 = 0,
        local_string1 = "",
        local_string2 = "",
        local_string3 = "",
        local_string4 = "",
        local_string5 = "",
        local_string6 = "",
        menu_position = "right",
        tempUserNameWeAreRemoving = "",
        psThisScr = "gro",
        pstries = 0,
        psCurTimeStamp = parseInt(Math.floor(Date.now() / 1e3)),
        psdivtitle = "",
        psSaveButtonEnabled = !0,
        _psmaxtries1 = 0,
        _psmaxtries2 = 0,
        _psShowLicFrame = !0,
        _psLicScripts = {
            pro: "Script #1: Inviter PRO version",
            mul: "Script #1: Inviter Multi-Pages version",
            lit: "Script #2: Comments - LITE version",
            plu: "Script #2: Comments - PLUS version",
            max: "Script #2: Comments - MAX version",
            gro: "Script #3: for Groups",
            fp: "Full Pack: access to all our scripts",
        },
        _email = "info@invitelikecomment.com",
        monthNames = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
        ],
        _txtreturn1 = "";
    api.runtime.sendMessage({ type: "getTabId" }, function (e) {
        tab_ID = e.tabId;
    });
    var _timeCheckLimit,
        currentTimeInSec = parseInt(Math.floor(Date.now() / 1e3)),
        cur_version = 0;
    if (
        (debug &&
            console.log(
                "TODO change CODE by script IDs when I publish then. NO LIMITS on beggining!!! SO I can send people a link to download the script."
            ),
        1 != scriptIsRunning)
    ) {
        debug && console.log("we start the script from 0"), (scriptIsRunning = 1);
        var popup = null;
        function read_def_values() {
                (p4_1 = 2),
                (p4_2 = 7),
                (tab4_auto_restart = !1),
                (tab4_auto_restart_minutes = 0.1),
                (tab4_limit_per_run = 490),
                (tab4_posts_exclusion = !1),
                (tab4_posts_exclusion_text = ""),
                (tab4_posts_ignoreByLike = !1),
                (tab4_posts_ignoreByLikeQ = 0),
                (tab4_posts_ignoreByMoreLess = "more");
        }
        (TotalClicksForAllTime = 0),
            (FirstInstalled = 0),
            (reviewLeft = !1),
            (temporaryPro = !1),
            (psfTr = 0),
            (psexp = 0),
            (psrenewCanc = 0),
            (pslicID = ""),
            (psemailID = ""),
            (psNotif1 = 1),
            (psNotif2 = 0),
            (psmessagelast = ""),
            (psscr = ""),
            (pstype = ""),
            (psdura = ""),
            (psactive = 0),
            (pswork = 0),
            (psCurRunType = 0),
            (installID = ""),
            read_def_values(),
            (counter1 = 0),
            (counter2 = 0),
            (counter3 = 0),
            (counter4 = 0),
            (counter5 = 0),
            (counter6 = 0),
            (local_counter1 = 0),
            (local_counter2 = 0),
            (local_counter3 = 0),
            (local_counter4 = 0),
            (local_counter5 = 0),
            (local_counter6 = 0),
            (local_string1 = ""),
            (local_string2 = ""),
            (local_string3 = ""),
            (local_string4 = ""),
            (local_string5 = ""),
            (local_string6 = ""),
            api.storage.sync.get(
                {
                    notif_other_tab: !1,
                    p4_1: 2,
                    p4_2: 7,
                    psfTr: 0,
                    psexp: 0,
                    psrenewCanc: 0,
                    pslicID: "",
                    psemailID: "",
                    psNotif1: 1,
                    psNotif2: 0,
                    psmessagelast: "",
                    psscr: "",
                    pstype: "",
                    psdura: "",
                    psactive: 0,
                    installID: "",
                    TotalClicksForAllTime: 0,
                    FirstInstalled: 0,
                    reviewLeft: !1,
                    tab4_auto_restart: !1,
                    tab4_auto_restart_minutes: 0.1,
                    tab4_posts_exclusion: !1,
                    tab4_posts_exclusion_text: "",
                    tab4_posts_ignoreByLike: !1,
                    tab4_posts_ignoreByLikeQ: 0,
                    tab4_posts_ignoreByMoreLess: "more",
                    tab4_limit_per_run: 490,
                },
                function (e) {
                    e
                        ? ((notif_other_tab = e.notif_other_tab),
                          Number(e.p4_2) >= Number(e.p4_1) && ((p4_1 = Number(e.p4_1)), (p4_2 = Number(e.p4_2))),
                          (psfTr = Number(e.psfTr)),
                          (psexp = Number(e.psexp)),
                          (psrenewCanc = Number(e.psrenewCanc)),
                          (pslicID = e.pslicID),
                          (psemailID = e.psemailID),
                          (psNotif1 = Number(e.psNotif1)),
                          (psNotif2 = Number(e.psNotif2)),
                          (psmessagelast = e.psmessagelast),
                          (psscr = e.psscr),
                          (pstype = e.pstype),
                          (psdura = e.psdura),
                          (psactive = Number(e.psactive)),
                          (installID = e.installID),
                          verAlwaysFree || calcLicVars(),
                          (tab4_auto_restart = e.tab4_auto_restart),
                          (tab4_auto_restart_minutes = Number(e.tab4_auto_restart_minutes)),
                          (tab4_limit_per_run = Number(e.tab4_limit_per_run)),
                          (tab4_posts_exclusion = e.tab4_posts_exclusion),
                          (tab4_posts_exclusion_text = e.tab4_posts_exclusion_text.toString()).length > 1 &&
                              (tab4_posts_exclusion_textArr = tab4_posts_exclusion_text
                                  .split(",")
                                  .map(function (e) {
                                      return e.replace(/\u00A0/g, " ").trim();
                                  })
                                  .filter(function (e) {
                                      return e.length > 0;
                                  })),
                          (tab4_posts_ignoreByLike = e.tab4_posts_ignoreByLike),
                          (tab4_posts_ignoreByLikeQ = Number(e.tab4_posts_ignoreByLikeQ)),
                          (tab4_posts_ignoreByMoreLess = e.tab4_posts_ignoreByMoreLess.toString()),
                          (TotalClicksForAllTime = Number(e.TotalClicksForAllTime)),
                          (FirstInstalled = e.FirstInstalled.toString()),
                          (reviewLeft = e.reviewLeft))
                        : verAlwaysFree || calcLicVars(),
                        0 != verType &&
                            ((temporaryPro = !0),
                            ((0 != FirstInstalled &&
                                reviewLeft &&
                                Math.floor(Date.now() / 1e3) - Number(FirstInstalled) > 3456e3) ||
                                (0 != FirstInstalled &&
                                    Number(FirstInstalled) < 1570275047e3 &&
                                    Math.floor(Date.now() / 1e3) - Number(FirstInstalled) > 3456e3) ||
                                (0 != FirstInstalled &&
                                    Math.floor(Date.now() / 1e3) - Number(FirstInstalled) > 864e3)) &&
                                (temporaryPro = !1),
                            (temporaryPro = !1)),
                        (temporaryPro = !1),
                        "undefined" != typeof forceLoad && forceLoad
                            ? (debug && console.log("force load to refresh the page"),
                              setTimeout(function () {
                                  1 == scriptIsRunning &&
                                      ((OLDcounter1 = "undefined" != typeof _counter1 ? _counter1 : 0),
                                      (counter1 = "undefined" != typeof _counter1 ? _counter1 : 0),
                                      9 == _run ? runScript91() : just_start());
                              }, 3e3))
                            : (debug && console.log("start here just start"), just_start());

                }
            );
    } else (scriptIsRunning = 0), stopScript(api.i18n.getMessage("you_stop") + "\r");
} else {
    if (
        (debug &&
            console.log(
                "We verify if we need to show progress bar of the script in another tab. Also check stop script notification and reminder to run the script"
            ),
        "undefined" != typeof progressBarActive)
    ) {
        debug && console.log("Progress Bar shown on this page");
        var e = document.getElementsByTagName("head")[0],
            t = document.getElementsByTagName("body")[0];
        (n = document.createElement("div")).setAttribute("id", "fb-progress-bar"),
            (n.innerHTML =
                '<div id="fb-notification" class="fb-style"><div class="fb-logo">' +
                api.runtime.getManifest().name +
                '</div><div class="progress-bar" width="' +
                progress_bar_len +
                '"><span class="fb-close"></span></div>');
    }
    if ("undefined" != typeof scriptStoppedNotif) {
        debug && console.log("Progress Bar shown on this page");
        (e = document.getElementsByTagName("head")[0]), (t = document.getElementsByTagName("body")[0]);
        (n = document.createElement("div")).setAttribute("id", "fb-progress-bar"),
            (n.innerHTML =
                '<div id="fb-notification" class="fb-style"><div class="fb-logo">' +
                api.runtime.getManifest().name +
                ' stopped! Open Facebook to see the result and run it on the other post/page/account!</div><span class="fb-close"></span>');
    }
    if ("undefined" != typeof reminderToRunScript) {
        debug && console.log("reminderToRunScript shown on this page");
        (e = document.getElementsByTagName("head")[0]), (t = document.getElementsByTagName("body")[0]);
        (n = document.createElement("div")).setAttribute("id", "fb-progress-bar"),
            (n.innerHTML =
                '<div id="fb-notification" class="fb-style"><div class="fb-logo">You did not run the script ' +
                api.runtime.getManifest().name +
                ' for a while! Open Faceboook.com and run the script or disable this notification!</div><span class="fb-close"></span>');
    }
    if (showEndNotifOnly2) {
        var n,
            elementUpd = document.getElementsByTagName("body")[0];
        (n = document.createElement("div")).setAttribute("id", "fbs_modal"),
            n.setAttribute(
                "style",
                'text-align:center;font-family:"lucida grande",tahoma,verdana,arial,sans-serif;padding:10px;width:40%;border:2px solid #ccc;background-color:#fff;position:fixed;margin:0 auto;z-index:999;top: 100px;left:30%;font-size:2em;'
            ),
            (n.innerHTML =
                '<style>.fbs_close:hover,.fbs_close:focus {  color: #000;  text-decoration: none;  cursor: pointer;}</style><div class="fbs_modal-content"><span class="fbs_close" style="color: #aaaaaa;float: right;font-size: 28px;font-weight: bold;"onclick="var elem = document.getElementById(\'fbs_modal\');if (elem && elem.parentNode){elem.parentNode.removeChild(elem);}return false;">&times;</span><p>' +
                api.runtime.getManifest().name +
                ":<br> Script stopped! Switch back to Facebook tab to read all information!</p></div>"),
            elementUpd.appendChild(n),
            (popup3 = n);
    } else iTh();
}
function just_start() {
    "undefined" != typeof popupInfo && popupInfo
        ? setTimeout(function () {
              destroyPopupInfo();
          }, 10)
        : setTimeout(function () {
              createPopupInfo();
          }, 30);
}
function destroyPopupInfo() {
    (scriptIsRunning = 0),
        "undefined" != typeof popupInfo &&
            popupInfo &&
            popupInfo.parentElement &&
            popupInfo.parentElement.removeChild(popupInfo),
        (popupInfo = null);
}

function createPopupInfo() {
    scriptIsRunning = 0;
    var e = document.getElementsByTagName("body")[0],
        t = document.createElement("div");
    var pauseFrom =
            '<option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="8">8</option><option value="13">13</option><option value="18">18</option><option value="30">30</option><option value="50">50</option><option value="80">80</option><option value="150">150</option><option value="180">180</option>',
        pauseTo =
            '<option value="2.5">2.5</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="7">7</option><option value="8">8</option><option value="10">10</option><option value="15">15</option><option value="22">22</option><option value="35">35</option><option value="55">55</option><option value="75">75</option><option value="90">90</option><option value="150">150</option><option value="180">180</option>';
    var lic = '<div class="licDiv" style="display:none;"></div>';
    verAlwaysFree && (lic = "");
    t.setAttribute("id", "fbe-container"), $(window).scrollTop(0);
    t.innerHTML =
        '<link rel="stylesheet" type="text/css" href="' +
        api.runtime.getURL("content.css") +
        '" charset="utf-8"><div class="fbt" style="position:absolute!important;"><div class="fbe-header nrv' +
        verType +
        '"><h3>' +
        api.runtime.getManifest().name +
        " (version: " +
        api.runtime.getManifest().version +
        ')</h3><div id="fbe-close-container"></div></div><div class="fbe-content"><div class="warning-notification" style="display:none;"></div>' +
        lic +
        '<div class="fbe-intro"><p style="margin-top: 0;text-align: left;"><span style="color:green">Mở <b>nhóm Facebook</b>, vào mục <b>Thảo luận</b> để bài viết hiện ra rồi bấm nút xóa bên dưới. Extension chỉ xóa bài viết trong nhóm này.</span><br><br>Nghỉ ngẫu nhiên sau mỗi bài từ <select id="p4_1">' +
        pauseFrom +
        '</select> đến <select id="p4_2">' +
        pauseTo +
        '</select> giây.</p><p style="margin: 0;text-align: left;"><label><span style="color:green"><b>Giới hạn mỗi lần chạy:</b></span> <input name="tab4_limit_per_run" value="490" type="number" style="width:60px"> bài.</label><br><label><input type="checkbox" id="tab4_auto_restart"><span style="color:green"><b>Khi dừng, tự tải lại trang và chạy tiếp sau ~</b></span> <b><input name="tab4_auto_restart_minutes" value="120" type="number" style="width:40px"> phút.</b></label><br><input type="checkbox" id="tab4_posts_exclusion"><label for="tab4_posts_exclusion"><span style="color:green"><b>Bỏ qua bài của các user / ID bài sau</b></span> (cách nhau bằng dấu phẩy): <input name="tab4_posts_exclusion_text" value="" type="text" style="width:180px"></label><br><input type="checkbox" id="tab4_posts_ignoreByLike"><label for="tab4_posts_ignoreByLike"><span style="color:green"><b>Bỏ qua bài có <select name="tab4_posts_ignoreByMoreLess"><option value="more"' +
        ("more" == tab4_posts_ignoreByMoreLess ? ' selected="selected"' : "") +
        '>nhiều hơn</option><option value="less"' +
        ("less" == tab4_posts_ignoreByMoreLess ? ' selected="selected"' : "") +
        '>ít hơn</option></select></b></span> <input name="tab4_posts_ignoreByLikeQ" value="0" type="number" style="width:40px"> lượt thích.</label><br><span class="red"><b>LƯU Ý!</b> Facebook có thể làm script dừng sớm. Khi đó đặt giới hạn 10-20 bài/lần và bật tự chạy lại sau 0.01 phút.</span></p><div class="fbe-actions fbe-button9"></div></div><a href="#" id="reset_to_def" style="float:left;">Đặt lại mặc định.</a><a href="#" id="move_menu" style="float:right;margin:0 10px;">&lt;= Chuyển menu sang trái</a></div>';
    e.appendChild(t), (popupInfo = t), setSettingsToUI();
    var closeBtn = $('<div class="fbe-btn-close" id="fbe-close"></div>').click(destroyPopupInfo);
    jQuery("#fbe-close-container").html(closeBtn);
    var disabled = verFree && !temporaryPro ? " fbe-disabled" : "";
    var deleteBtn = $(
        '<div class="fbe-btn' + disabled + '" id="fbe-ready"><span class="fbe-btn-text">XÓA BÀI VIẾT NHÓM</span></div>'
    ).click(runScript9);
    jQuery(".fbe-button9").html(deleteBtn),
        $("#reset_to_def").on("click", reset_def_settings),
        $("#move_menu").on("click", move_menu),
        psupdateFrameWithNewLicenseInfo(!1);
}

function setSettingsToUI() {
    (document.getElementById("p4_1").value = p4_1),
        (document.getElementById("p4_2").value = p4_2),
        (document.getElementById("tab4_auto_restart").checked = tab4_auto_restart),
        (document.getElementsByName("tab4_auto_restart_minutes")[0].value = tab4_auto_restart_minutes),
        (document.getElementsByName("tab4_limit_per_run")[0].value = tab4_limit_per_run),
        (document.getElementById("tab4_posts_exclusion").checked = tab4_posts_exclusion),
        (document.getElementsByName("tab4_posts_exclusion_text")[0].value = tab4_posts_exclusion_text),
        (document.getElementById("tab4_posts_ignoreByLike").checked = tab4_posts_ignoreByLike),
        (document.getElementsByName("tab4_posts_ignoreByLikeQ")[0].value = tab4_posts_ignoreByLikeQ),
        (document.getElementsByName("tab4_posts_ignoreByMoreLess")[0].value = tab4_posts_ignoreByMoreLess);
}
function reset_def_settings() {
    confirm("Đặt lại toàn bộ cài đặt về mặc định?") &&
        (read_def_values(), chromeSaveLocalSettings(), setSettingsToUI());
}

function move_menu() {
    "right" == menu_position
        ? ($(".fbt").css({ right: "initial", left: "20px" }),
          (menu_position = "left"),
          $("#move_menu").text("Chuyển menu sang phải =>"))
        : "left" == menu_position &&
          ($(".fbt").css({ left: "initial", right: "20px" }),
          (menu_position = "right"),
          $("#move_menu").text("<= Chuyển menu sang trái"));
}

function updatePopup(e) {
    counter1 > 100 &&
        (RamMessageInfo =
            '<br><span style="font-size:0.7em!important;"><span style="color:red"><b>Mẹo giảm RAM:</b></span> Facebook dùng nhiều RAM. Nếu gặp lỗi "Aw, Snap!", hãy đặt giới hạn 200/500/1000 bài và bật tự chạy lại sau 1 phút để tải lại trang, giải phóng RAM.</span>'),
        9 == e &&
            ((local_string1 = "Đã xóa: " + counter1 + " bài."),
            (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo));
}
function updatePopup2(e) {
    document.getElementById("popup-information").innerText =
        document.getElementById("popup-information").innerText + "\r\n" + e;
}
function createPopup(e) {
    var t =
            '<div id="running-info"></div><span style="font-size:0.7em!important;">' +
            api.i18n.getMessage("switch_tab_info") +
            "</span><br>",
        r = "top: 5px;";
    (approvePosts || declinePosts || e) && (r = "bottom: 15px;");
    document.getElementsByTagName("head")[0];
    var i = document.getElementsByTagName("body")[0],
        n = document.createElement("div");
    n.setAttribute("id", "add-all-div-sw"),
        n.setAttribute(
            "style",
            'text-align:center;font-family:"lucida grande",tahoma,verdana,arial,sans-serif;padding:10px;width:80%;border:2px solid #ccc;background-color:#fff;position:fixed;margin:0 auto;z-index:999;' +
                r +
                "left:10%;font-size:2em;"
        ),
        (n.innerHTML =
            "<link rel='stylesheet' type='text/css' href='" +
            api.runtime.getURL("content.css") +
            "' charset='utf-8'> <span id=\"popup-information\">Đang xóa bài viết...</span><br>" +
            t +
            '<div id="fbe-stopit" class="btn-div"></div>'),
        i.appendChild(n),
        (popup = n);
    var o = $('<div class="fbe-btn fbe-btn2"><span class="fbe-btn-text">DỪNG LẠI</span></div>').click(stopScript);
    if ((jQuery("#fbe-stopit").html(o), 0 == getElem("#invite-shared-elem-comment").length)) {
        var a = document.createElement("div");
        a.setAttribute("id", "invite-shared-elem-comment"), a.setAttribute("style", "display:none;"), i.appendChild(a);
    }
    elementUpdCommentText = document.getElementById("invite-shared-elem-comment");
}

function saveQuickVars() {
    if (
        (document.location.href.indexOf("//m.facebook.com") > -1 &&
            alert("Script không chạy trên bản mobile! Hãy dùng trình duyệt máy tính!"),
        document.getElementById("p4_1"))
    ) {
        if (
            ((p4_1 = Number(document.getElementById("p4_1").value)),
            (p4_2 = Number(document.getElementById("p4_2").value)),
            p4_1 > p4_2)
        ) {
            var e = p4_1;
            (p4_1 = p4_2), (p4_2 = e);
        }
        (tab4_limit_per_run = document.getElementsByName("tab4_limit_per_run")[0].value),
            (tab4_auto_restart = document.getElementById("tab4_auto_restart").checked),
            (tab4_auto_restart_minutes = document.getElementsByName("tab4_auto_restart_minutes")[0].value),
            (tab4_posts_exclusion = document.getElementById("tab4_posts_exclusion").checked),
            (tab4_posts_exclusion_text = document.getElementsByName("tab4_posts_exclusion_text")[0].value).length > 1
                ? (tab4_posts_exclusion_textArr = tab4_posts_exclusion_text
                      .split(",")
                      .map(function (e) {
                          return e.replace(/\u00A0/g, " ").trim();
                      })
                      .filter(function (e) {
                          return e.length > 0;
                      }))
                : (tab4_posts_exclusion_textArr.length = 0),
            (tab4_posts_ignoreByLike = document.getElementById("tab4_posts_ignoreByLike").checked),
            (tab4_posts_ignoreByLikeQ = Number(document.getElementsByName("tab4_posts_ignoreByLikeQ")[0].value)),
            (tab4_posts_ignoreByMoreLess = document.getElementsByName("tab4_posts_ignoreByMoreLess")[0].value),
            chromeSaveLocalSettings(),
            (scriptJustStopped = !1);
    }
    (counter1 = 0), (local_string1 = "");
}

function chromeSaveLocalSettings() {
    api.storage.sync.set(
        {
            p4_1: p4_1,
            p4_2: p4_2,
            tab4_auto_restart: tab4_auto_restart,
            tab4_auto_restart_minutes: tab4_auto_restart_minutes,
            tab4_limit_per_run: tab4_limit_per_run,
            tab4_posts_exclusion: tab4_posts_exclusion,
            tab4_posts_exclusion_text: tab4_posts_exclusion_text,
            tab4_posts_ignoreByLike: tab4_posts_ignoreByLike,
            tab4_posts_ignoreByLikeQ: tab4_posts_ignoreByLikeQ,
            tab4_posts_ignoreByMoreLess: tab4_posts_ignoreByMoreLess,
        },
        function () {}
    );
}
function iTh(e, t) {}
function postLikesCheckForTab4(e) {
    return (
        (_returnPostLikesVar = !0),
        tab4_posts_ignoreByLike &&
            ($(e)
                .find("span.pcp91wgn,span.nnzkd6d7,span.xt0b8zv.x1e558r4")
                .not('span[aria-hidden="true"] .pcp91wgn,span[aria-hidden="true"] .nnzkd6d7').length > 0
                ? ("more" == tab4_posts_ignoreByMoreLess &&
                      $(e)
                          .find("span.pcp91wgn,span.nnzkd6d7,span.xt0b8zv.x1e558r4")
                          .not('span[aria-hidden="true"] .pcp91wgn,span[aria-hidden="true"] .nnzkd6d7')
                          .text().length > 0 &&
                      $.isNumeric(
                          $(e)
                              .find("span.pcp91wgn,span.nnzkd6d7,span.xt0b8zv.x1e558r4")
                              .not('span[aria-hidden="true"] .pcp91wgn,span[aria-hidden="true"] .nnzkd6d7')
                              .text()
                      ) &&
                      Number(
                          $(e)
                              .find("span.pcp91wgn,span.nnzkd6d7,span.xt0b8zv.x1e558r4")
                              .not('span[aria-hidden="true"] .pcp91wgn,span[aria-hidden="true"] .nnzkd6d7')
                              .text()
                      ) > tab4_posts_ignoreByLikeQ &&
                      (_returnPostLikesVar = !1),
                  "less" == tab4_posts_ignoreByMoreLess &&
                      $(e)
                          .find("span.pcp91wgn")
                          .not('span[aria-hidden="true"] .pcp91wgn,span[aria-hidden="true"] .nnzkd6d7')
                          .text().length > 0 &&
                      (!$.isNumeric(
                          $(e)
                              .find("span.pcp91wgn,span.nnzkd6d7,span.xt0b8zv.x1e558r4")
                              .not('span[aria-hidden="true"] .pcp91wgn,span[aria-hidden="true"] .nnzkd6d7')
                              .text()
                      ) ||
                          Number(
                              $(e)
                                  .find("span.pcp91wgn,span.nnzkd6d7,span.xt0b8zv.x1e558r4")
                                  .not('span[aria-hidden="true"] .pcp91wgn,span[aria-hidden="true"] .nnzkd6d7')
                                  .text()
                          ) < tab4_posts_ignoreByLikeQ) &&
                      (_returnPostLikesVar = !1))
                : "less" == tab4_posts_ignoreByMoreLess && tab4_posts_ignoreByLikeQ > 0 && (_returnPostLikesVar = !1)),
        _returnPostLikesVar
    );
}
function postNotToIgnore(e, t) {
    if (
        ((local_string4 = ""),
        (local_string5 = ""),
        (localBoolean3 = !0),
        $(e).find("._5u5j ._5pcq").length > 0 &&
            $(e).find("._5u5j ._5pcq")[0].getAttribute("href") &&
            $(e).find("._5u5j ._5pcq")[0].getAttribute("href").length > 0 &&
            (local_string4 = $(e).find("._5u5j ._5pcq")[0].getAttribute("href")),
        "" == local_string4 &&
            $(e)
                .find('a[role="link"]')
                .filter(function () {
                    return $(this).attr("href") && $(this).attr("href").indexOf("/group") > -1;
                })
                .attr("href") &&
            (local_string4 = $(e)
                .find('a[role="link"]')
                .filter(function () {
                    return $(this).attr("href") && $(this).attr("href").indexOf("/group") > -1;
                })
                .attr("href")),
        $(e).find("._5u5j .fwb .profileLink").length > 0 &&
            $(e).find("._5u5j .fwb .profileLink").first().text() &&
            $(e).find("._5u5j .fwb .profileLink").first().text().length > 0 &&
            (local_string5 = $(e).find("._5u5j .fwb .profileLink").first().text()),
        "" == local_string5 &&
            $(e)
                .find('a[role="link"]')
                .filter(function () {
                    return (
                        !$(this).attr("aria-label") &&
                        !$(this).attr("aria-hidden") &&
                        $(this).attr("href") &&
                        (-1 == $(this).attr("href").indexOf("/group") || $(this).attr("href").indexOf("/user") > -1)
                    );
                }).length > 0 &&
            (local_string5 = $(e)
                .find('a[role="link"]')
                .filter(function () {
                    return (
                        !$(this).attr("aria-label") &&
                        !$(this).attr("aria-hidden") &&
                        $(this).attr("href") &&
                        (-1 == $(this).attr("href").indexOf("/group") || $(this).attr("href").indexOf("/user") > -1)
                    );
                })
                .first()
                .text()),
        (local_string5.length > 0 || local_string4.length > 0) && t.length > 0)
    )
        for (i = 0; i < t.length; i++)
            1 == localBoolean3 &&
                (local_string5.length > 0 &&
                    local_string5.indexOf(t[i]) > -1 &&
                    (debug && console.log("We found " + t[i] + " in phrase " + local_string5), (localBoolean3 = !1)),
                local_string4.length > 0 &&
                    local_string4.indexOf(t[i]) > -1 &&
                    ((localBoolean3 = !1), debug && console.log("We found " + t[i] + " in phrase " + local_string4)));
    if (localBoolean3) {
        const r = Array.from(e.querySelectorAll("a")).map((e) => e.href);
        for (let e of t) {
            const t = String(e);
            r.some((e) => e.includes(t)) && (localBoolean3 = !1);
        }
    }
    return localBoolean3;
}
function runScript9() {
    (clickButtonFromMenu = !0),
        document.location.href.indexOf("//m.facebook.com") > -1
            ? alert("Script không chạy trên bản mobile! Hãy dùng trình duyệt máy tính!")
            : verFree && !temporaryPro
              ? alert("Tính năng này cần bản trả phí / license còn hạn!")
              : document.location.href.indexOf("/groups/") > -1 || document.location.href.indexOf("/search/posts") > -1
                ? confirm("Anh sắp xóa toàn bộ bài viết trong nhóm này, chắc chắn chứ?") &&
                  (saveQuickVars(),
                  tab4_posts_exclusion_textArr.length > 0 &&
                      !tab4_posts_exclusion &&
                      alert(
                          "LƯU Ý! Anh đã nhập user cần bỏ qua nhưng chưa bật ô bỏ qua! Muốn bỏ qua thì dừng script và bật ô đó lên!"
                      ),
                  destroyPopupInfo(),
                  runScript91())
                : alert("Script chỉ chạy trong nhóm! Mở nhóm, vào mục Thảo luận để bài viết hiện ra.");
}
var postClassForSearchPost = "",
    postClassForUserPost = "";
function runScript91() {
    createPopup(), (scriptIsRunning = 1), runScript92(0);
}
function runScript92(e) {
    1 == scriptIsRunning &&
        ((postClassForSearchPost =
            window.location.href.indexOf("/search") > 0
                ? ",.x1yztbdb.x1n2onr6.xh8yej3.x1ja2u2z>.x1n2onr6.x1ja2u2z"
                : ""),
        (postClassForUserPost =
            window.location.href.indexOf("/user") > 0 ? ",.x1yztbdb.x1n2onr6.xh8yej3.x1ja2u2z>.x1n2onr6.x1ja2u2z" : ""),
        isThisNewFbDesign2020()
            ? (inputs = getElem(
                  'div[role="feed"]>.x1n2onr6.xh8yej3' +
                      postClassForSearchPost +
                      postClassForUserPost +
                      ",.x1yztbdb.x1n2onr6.xh8yej3.x1ja2u2z>.x1n2onr6.x1ja2u2z",
                  '.x1n2onr6>div[role="article"],.x1a2a7pz div[role="article"],a.x1a2a7pz'
              ).filter(function () {
                  return (
                      0 == $(this).find('div[role="progressbar"]').length &&
                      $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                      0 == $(this).parents('div[role="article"]').length
                  );
              }))
            : (inputs = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        debug && console.log("We see posts to delete1: " + inputs.length),
        inputs.length > 0
            ? tab9_start_process()
            : e > 2
              ? tab4_auto_restart && !clickButtonFromMenu
                  ? (updatePopup(9), restartTab(9, tab4_auto_restart_minutes))
                  : stopScript("Không thấy bài viết nào trên trang này. Kiểm tra lại: đang ở đúng mục Thảo luận của nhóm chưa, và tắt trình chặn quảng cáo cho Facebook (nó làm đổi giao diện).")
              : (e++,
                tab9_scrollToBottom(),
                setTimeout(function () {
                    runScript92(e);
                }, 3700)));
}
function tab9_scrollToBottom(e) {
    1 == scriptIsRunning &&
        (window.scrollTo(0, document.body.scrollHeight),
        setTimeout(function () {
            getElem(".uiMorePagerPrimary").length > 0 && getElem(".uiMorePagerPrimary")[0].click();
        }, 700),
        (counter2 = e + 1));
}
function tab9_start_process() {
    1 == scriptIsRunning &&
        (updatePopup(9),
        (iElem = isThisNewFbDesign2020()
            ? getNewUIMainScrollOnly(
                  'div[role="feed"]>.x1n2onr6.xh8yej3' +
                      postClassForSearchPost +
                      postClassForUserPost +
                      ",.x1yztbdb.x1n2onr6.xh8yej3.x1ja2u2z>.x1n2onr6.x1ja2u2z",
                  '.x1n2onr6>div[role="article"],.x1a2a7pz div[role="article"],a.x1a2a7pz'
              ).filter(function () {
                  return (
                      0 == $(this).find('div[role="progressbar"]').length &&
                      $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                      0 == $(this).parents('div[role="article"]').length
                  );
              })
            : getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        (iNr = 0),
        debug && console.log("We see posts to delete2 and we start from 0: " + inputs.length),
        tab9_process1());
}
function tab9_process1() {
    1 == scriptIsRunning &&
        (debug && console.log("WE ARE AGAIN, iElem = " + iElem.length),
        getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
            getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel")[0].click(),
        getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]').filter(function () {
            return castToLower($(this).text()) == getLocalizedPhrase("ok");
        }).length > 0 &&
            getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]')
                .filter(function () {
                    return castToLower($(this).text()) == getLocalizedPhrase("ok");
                })[0]
                .click(),
        checkFbLimitPopup()
            ? stopScript("Facebook hiện popup giới hạn, thử lại sau!")
            : counter1 - OLDcounter1 >= tab4_limit_per_run
              ? tab4_auto_restart
                  ? restartTab(9, tab4_auto_restart_minutes)
                  : stopScript("Đã đạt giới hạn số bài đặt cho lần chạy này!")
              : (randTwoNumbers(0, 100) < 101 && window.scrollTo(0, $(iElem[iNr]).offset().top - 450),
                tab9_process2()));
}
function tab9_removeTrashIfExsists() {}
function tab9_removeAndGoToNext() {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020(),
        $(iElem[iNr]).remove(),
        ++iNr < 0 || iNr >= iElem.length
            ? (tab9_scrollToBottom(),
              setTimeout(function () {
                  $(window).scrollTop(200);
              }, 3e3),
              setTimeout(function () {
                  1 == scriptIsRunning &&
                      ((iElem = isThisNewFbDesign2020()
                          ? getNewUIMainScrollOnly(
                                'div[role="feed"]>.x1n2onr6.xh8yej3' +
                                    postClassForSearchPost +
                                    postClassForUserPost +
                                    ",.x1yztbdb.x1n2onr6.xh8yej3.x1ja2u2z>.x1n2onr6.x1ja2u2z",
                                '.x1n2onr6>div[role="article"],.x1a2a7pz div[role="article"],a.x1a2a7pz'
                            ).filter(function () {
                                return (
                                    0 == $(this).find('div[role="progressbar"]').length &&
                                    $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                                    0 == $(this).parents('div[role="article"]').length
                                );
                            })
                          : getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                                return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
                            })),
                      debug && console.log("we get new elem! " + iElem.length),
                      iElem.length > 0
                          ? ((iNr = 0), tab9_process1())
                          : tab4_auto_restart
                            ? restartTab(9, tab4_auto_restart_minutes)
                            : stopScript("Đã quét hết danh sách bài viết!"));
              }, 5e3))
            : setTimeout(function () {
                  tab9_process1();
              }, 500));
}
function tab9_process2() {
    1 == scriptIsRunning &&
        (debug && console.log("We process post nr:" + iNr),
        (!tab4_posts_exclusion ||
            (tab4_posts_exclusion && postNotToIgnore(iElem[iNr], tab4_posts_exclusion_textArr))) &&
        postLikesCheckForTab4(iElem[iNr])
            ? ((inputs1 = isThisNewFbDesign2020()
                  ? $(iElem[iNr]).find('div[aria-haspopup="menu"]').first()
                  : $(iElem[iNr])
                        .find("._4r_y .uiPopover ._4xev")
                        .filter(function () {
                            return (
                                $(this).attr("data-testid") &&
                                $(this).attr("data-testid").indexOf("post_chevron_button") >= 0
                            );
                        })
                        .first()),
              debug && console.log("Quantity of btn:" + inputs1.length),
              inputs1.length > 0
                  ? ($(inputs1)[0].click(),
                    debug && console.log("WE CLICK HERE 1"),
                    setTimeout(
                        function () {
                            isThisNewFbDesign2020()
                                ? 0 ==
                                      (inputs2 = getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                                          return (
                                              startsWithSafe(
                                                  $(this).find("span").text(),
                                                  getLocalizedPhrase("deleteOwnPost")
                                              ) ||
                                              startsWithSafe(
                                                  $(this).find("span").text(),
                                                  getLocalizedPhrase("deletePost")
                                              ) ||
                                              startsWithSafe(
                                                  $(this).find("span").text(),
                                                  getLocalizedPhrase("deletePost2")
                                              )
                                          );
                                      })).length &&
                                  0 ==
                                      (inputs2 = getNewUIMainScrollOnly('div[role="menu"] div').filter(function () {
                                          return (
                                              startsWithSafe(
                                                  $(this).find("span").text(),
                                                  getLocalizedPhrase("deleteOwnPost")
                                              ) ||
                                              startsWithSafe(
                                                  $(this).find("span").text(),
                                                  getLocalizedPhrase("deletePost")
                                              ) ||
                                              startsWithSafe(
                                                  $(this).find("span").text(),
                                                  getLocalizedPhrase("deletePost2")
                                              )
                                          );
                                      })).length &&
                                  (inputs2 = getNewUIMainScrollOnly("div div").filter(function () {
                                      return (
                                          startsWithSafe(
                                              $(this).find("span").text(),
                                              getLocalizedPhrase("deleteOwnPost")
                                          ) ||
                                          startsWithSafe(
                                              $(this).find("span").text(),
                                              getLocalizedPhrase("deletePost")
                                          ) ||
                                          startsWithSafe($(this).find("span").text(), getLocalizedPhrase("deletePost2"))
                                      );
                                  }))
                                : (inputs2 = getElem(
                                      ".uiContextualLayer ._54nf ._54nc",
                                      ".hidden_elem ._54nf ._54nc"
                                  ).filter(function () {
                                      return (
                                          $(this).attr("ajaxify") &&
                                          ($(this).attr("ajaxify").indexOf("content/remove/") >= 0 ||
                                              $(this).attr("ajaxify").indexOf("mall/delete/") >= 0 ||
                                              $(this).attr("ajaxify").indexOf("content/delete/") >= 0)
                                      );
                                  })),
                                inputs2.length > 0
                                    ? ($(inputs2)[0].click(),
                                      debug && console.log("WE CLICK inputs2!!!"),
                                      tab9_confirmDeletePost(0))
                                    : (debug && console.log("we will remove it!"), tab9_removeAndGoToNext());
                        },
                        randTwoNumbers(1600, 2200)
                    ))
                  : tab9_removeAndGoToNext())
            : tab9_removeAndGoToNext());
}
function tab9_confirmDeletePost(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    ((getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 ||
                        getNewUIMainScrollOnly('div[role="dialog"] span').filter(function () {
                            return "ok" == castToLower($(this).text());
                        }).length > 0) &&
                        (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 ||
                            getNewUIMainScrollOnly('div[role="dialog"] span')
                                .filter(function () {
                                    return "ok" == castToLower($(this).text());
                                })[0]
                                .click()),
                    setTimeout(function () {
                        getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 ||
                        getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]').filter(function () {
                            return (
                                ($(this).attr("aria-label") &&
                                    (castToLower($(this).attr("aria-label")) == getLocalizedPhrase("deleteConfirm1") ||
                                        castToLower($(this).attr("aria-label")) ==
                                            getLocalizedPhrase("deleteConfirm2"))) ||
                                castToLower($(this).text().trim()) == getLocalizedPhrase("deleteConfirm1") ||
                                castToLower($(this).text().trim()) == getLocalizedPhrase("deleteConfirm2")
                            );
                        }).length > 0
                            ? (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 &&
                                  getElem("._4t2a .uiOverlayFooter .layerConfirm")[0].click(),
                              getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]').filter(function () {
                                  return (
                                      ($(this).attr("aria-label") &&
                                          (startsWithSafe(
                                              $(this).attr("aria-label"),
                                              getLocalizedPhrase("deleteConfirm1")
                                          ) ||
                                              startsWithSafe(
                                                  $(this).attr("aria-label"),
                                                  getLocalizedPhrase("deleteConfirm2")
                                              ))) ||
                                      startsWithSafe($(this).text().trim(), getLocalizedPhrase("deleteConfirm1")) ||
                                      startsWithSafe($(this).text().trim(), getLocalizedPhrase("deleteConfirm2"))
                                  );
                              }).length > 0 &&
                                  getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]')
                                      .filter(function () {
                                          return (
                                              ($(this).attr("aria-label") &&
                                                  (startsWithSafe(
                                                      $(this).attr("aria-label"),
                                                      getLocalizedPhrase("deleteConfirm1")
                                                  ) ||
                                                      startsWithSafe(
                                                          $(this).attr("aria-label"),
                                                          getLocalizedPhrase("deleteConfirm2")
                                                      ))) ||
                                              startsWithSafe(
                                                  $(this).text().trim(),
                                                  getLocalizedPhrase("deleteConfirm1")
                                              ) ||
                                              startsWithSafe(
                                                  $(this).text().trim(),
                                                  getLocalizedPhrase("deleteConfirm2")
                                              )
                                          );
                                      })
                                      [
                                          getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]').filter(
                                              function () {
                                                  return (
                                                      ($(this).attr("aria-label") &&
                                                          (startsWithSafe(
                                                              $(this).attr("aria-label"),
                                                              getLocalizedPhrase("deleteConfirm1")
                                                          ) ||
                                                              startsWithSafe(
                                                                  $(this).attr("aria-label"),
                                                                  getLocalizedPhrase("deleteConfirm2")
                                                              ))) ||
                                                      startsWithSafe(
                                                          $(this).text().trim(),
                                                          getLocalizedPhrase("deleteConfirm1")
                                                      ) ||
                                                      startsWithSafe(
                                                          $(this).text().trim(),
                                                          getLocalizedPhrase("deleteConfirm2")
                                                      )
                                                  );
                                              }
                                          ).length - 1
                                      ].click(),
                              counter1++,
                              updatePopup(9),
                              TotalClicksForAllTime++,
                              clearTimeout(_timeCheckLimit),
                              (_timeCheckLimit = setTimeout(function () {
                                  checkLimitationPopup(),
                                      (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 ||
                                          getNewUIMainScrollOnly('div[role="dialog"] span').filter(function () {
                                              return "ok" == castToLower($(this).text());
                                          }).length > 0) &&
                                          (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 ||
                                              getNewUIMainScrollOnly('div[role="dialog"] span')
                                                  .filter(function () {
                                                      return "ok" == castToLower($(this).text());
                                                  })[0]
                                                  .click()),
                                      tab9_removeInfoAboutRemovedPost(0);
                              }, 1800)),
                              setTimeout(function () {
                                  tab9_removeAndGoToNext();
                              }, getTimeoutAfterClick4()))
                            : e < 3
                              ? (e++,
                                setTimeout(function () {
                                    tab9_confirmDeletePost(e);
                                }, 1800))
                              : tab9_removeAndGoToNext();
                    }, 400));
            },
            randTwoNumbers(1600, 2200)
        );
}
function tab9_removeInfoAboutRemovedPost(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    (getElem("._5pcb .uiBoxGray").length > 0 && getElem("._5pcb .uiBoxGray")[0].remove(),
                    getElem(".x9f619.x1n2onr6.x1ja2u2z.x78zum5.xdt5ytf.x2lah0s.x193iq5w.xyamay9").filter(function () {
                        return $(this).find(".x1yztbdb.x1n2onr6.xh8yej3.x1ja2u2z").length > 0;
                    }).length > 0 &&
                        getElem(".x9f619.x1n2onr6.x1ja2u2z.x78zum5.xdt5ytf.x2lah0s.x193iq5w.xyamay9")
                            .filter(function () {
                                return $(this).find(".x1yztbdb.x1n2onr6.xh8yej3.x1ja2u2z").length > 0;
                            })[0]
                            .remove(),
                    getElem(".x1yztbdb.x1n2onr6.xh8yej3.x1ja2u2z").filter(function () {
                        return $(this).text().toLowerCase().includes("has been removed from your group");
                    }).length > 0 &&
                        getElem(".x1yztbdb.x1n2onr6.xh8yej3.x1ja2u2z")
                            .filter(function () {
                                return $(this).text().toLowerCase().includes("has been removed from your group");
                            })[0]
                            .remove());
            },
            randTwoNumbers(600, 1200)
        );
}
function restartTab(e, t, r) {
    if (((void 0 !== r && "object" != typeof r) || (r = ""), 1 == scriptIsRunning))
        if (0 == t) restartTabNow(e);
        else {
            var i = 60 * t;
            (i = addRandomToTheTimer(i)) <= 0 && (i = 30);
            var n = new Date();
            n.setSeconds(n.getSeconds() + i),
                updatePopup2(
                    r +
                        "Script sẽ tải lại trang và quét tiếp sau ~" +
                        t +
                        " phút (lúc " +
                        ("0" + n.getHours()).slice(-2) +
                        ":" +
                        ("0" + n.getMinutes()).slice(-2) +
                        ":" +
                        ("0" + n.getSeconds()).slice(-2) +
                        ")"
                ),
                (i *= 1e3),
                (_timer = setTimeout(function () {
                    1 == scriptIsRunning && restartTabNow(e);
                }, i));
        }
}
function restartTabSeconds(e, t) {
    if (1 == scriptIsRunning)
        if (0 == t) restartTabNow(e);
        else {
            var r = t;
            (r = addRandomToTheTimer(r)) <= 0 && (r = 10);
            var i = new Date();
            i.setSeconds(i.getSeconds() + r),
                updatePopup2(
                    "Script will reload this page and scan it again in ~" +
                        t +
                        " seconds (at " +
                        ("0" + i.getHours()).slice(-2) +
                        ":" +
                        ("0" + i.getMinutes()).slice(-2) +
                        ":" +
                        ("0" + i.getSeconds()).slice(-2) +
                        ")"
                ),
                (r *= 1e3),
                (_timer = setTimeout(function () {
                    1 == scriptIsRunning && restartTabNow(e);
                }, r));
        }
}
function restartTabNow(e) {
    1 == scriptIsRunning &&
        api.runtime.sendMessage(
            {
                type: "restartThis",
                tabID: tab_ID,
                run: e,
                counter1: counter1,
                counter2: counter2,
                counter3: counter3,
                counter4: counter4,
                counter5: counter5,
                counter6: counter6,
                localBoolean1: localBoolean1,
                localBoolean2: localBoolean2,
            },
            function (e) {}
        );
}
function stopScript(e, t) {
    if (alertWeDontHaveLocal) {
        (scriptJustStopped = !0),
            (void 0 !== e && "object" != typeof e) || (e = api.i18n.getMessage("done") + "<br>"),
            (void 0 !== t && "object" != typeof t) || (t = !1),
            "undefined" != typeof forceLoad && forceLoad && (forceLoad = !1),
            clearTimeout(_timer),
            console.log("Total of good clicks by this script:" + TotalClicksForAllTime),
            0 == FirstInstalled && (FirstInstalled = Math.floor(Date.now() / 1e3).toString()),
            api.storage.sync.set(
                { TotalClicksForAllTime: TotalClicksForAllTime, FirstInstalled: FirstInstalled },
                function () {}
            );
        scriptIsRunning = 0;
        $("#popup-information").length > 0 &&
            (e.length > 3 && (e += "<br>"),
            (e = (e += $("#popup-information").html()).replace(/font-size:\s*0\.7em\s*!?important?;?/gi, ""))),
            destroyPopup();
        var r = new Date();
        showAlert(
            "Thời gian: " +
                ("0" + r.getHours()).slice(-2) +
                ":" +
                ("0" + r.getMinutes()).slice(-2) +
                ":" +
                ("0" + r.getSeconds()).slice(-2) +
                ".<br>" +
                e
        );
    }
}

function showAlert(e) {
    console.log(e);
    var t = document.getElementsByTagName("body")[0],
        r = document.createElement("div");
    r.setAttribute("id", "add-all-div-sw3"),
        (r.innerHTML =
            '<div style="margin: 0 auto 40px;z-index: 10000;position: fixed;left: calc(50% - 250px);top: calc(40% - 59px);width: 500px;"><div style="border: 10px solid rgba(82, 82, 82, .7);-webkit-border-radius: 8px;"><div style="background-color: #fff;"><div><div style="padding:5px 10px;background-color: #6d84b4;border: 1px solid #3b5998;border-bottom: 0;color: #fff;font-size: 14px;font-weight: bold;">' +
            api.i18n.getMessage("after_done") +
            '</div><div style="padding:10px;border-color: #555;border-style: solid;border-width: 0 1px;">' +
            e +
            '</div><div style="border-color: #555;border-style: solid;border-width: 0 1px;border-bottom-width: 1px;"><div style="text-align: right;padding: 10px;background-color: #f2f2f2;border: 1px solid #ccc;border-bottom: none;border-left: none;border-right: none;" id="FBIAB"><a style="margin-left:5px;" href="#" target="_blank" id="FBscriptPRClose">' +
            api.i18n.getMessage("after_close") +
            "</a></div></div></div></div></div></div>"),
        t.appendChild(r),
        (timerShowNotifEnd = setTimeout(function () {
            api.runtime.sendMessage({ type: "notifENDrun:" + tab_ID }, function (e) {});
        }, 1e3 * delayBeforeNotifOtherTabSec)),
        $("#FBscriptPRClose").click(function (e) {
            e.preventDefault(), clearTimeout(timerShowNotifEnd);
            var t = $("#add-all-div-sw3");
            t && t[0].parentNode && t[0].parentNode.removeChild(t[0]);
        });
}
function destroyPopup() {
    popup && popup.parentElement && popup.parentElement.removeChild(popup);
}
function checkLimitationPopup() {
    if (
        1 == scriptIsRunning &&
        ((getElem("._pig").length > 0 && getElem("._4t2a").is(":visible")) ||
            getElem("button#captcha_dialog_submit_button").length > 0)
    ) {
        _elsHelpCont = getElem("._pig");
        for (var e = 0; e < _elsHelpCont.length; e++)
            _elsHelpCont[e].innerHTML.indexOf("/help/contact/") > -1 &&
                ((scriptIsRunning = 0),
                console.log("LIMIT REACHED error shown!"),
                stopScript(api.i18n.getMessage("facebook_limit_block") + "\r", !0));
    }
}
function randTwoNumbers(e, t) {
    return e == t
        ? e
        : e > t
          ? Math.floor(Math.random() * (e - t + 1)) + t
          : Math.floor(Math.random() * (t - e + 1)) + e;
}
function getTimeoutAfterClick4() {
    return Math.floor(Math.random() * (1e3 * p4_2 - 1e3 * p4_1 + 1)) + 1e3 * p4_1;
}
function addRandomToTheTimer(e) {
    return Math.floor(Math.random() * (e + 0.2 * e - (e - 0.2 * e) + 1)) + (e - 0.2 * e);
}
function getNewUIMainScrollOnly(e, t) {
    return t
        ? getElem(e, t).filter(function () {
              var e = !0;
              return (
                  $(this)
                      .parents("div")
                      .each(function () {
                          $(this).attr("aria-hidden") && "true" == $(this).attr("aria-hidden") && (e = !1);
                      }),
                  e
              );
          })
        : getElem(e).filter(function () {
              var e = !0;
              return (
                  $(this)
                      .parents("div")
                      .each(function () {
                          $(this).attr("aria-hidden") && "true" == $(this).attr("aria-hidden") && (e = !1);
                      }),
                  e
              );
          });
}
function castToLower(e) {
    return void 0 === e ? e : e.length > 0 ? e.toLowerCase() : void 0;
}
function saveLicSettingsContent() {
    api.storage.sync.set(
        {
            psfTr: psfTr,
            pslicID: pslicID,
            psemailID: psemailID,
            psNotif1: psNotif1,
            psNotif2: psNotif2,
            psmessagelast: psmessagelast,
            psscr: psscr,
            pstype: pstype,
            psdura: psdura,
            psactive: psactive,
        },
        function () {}
    );
}
function calcLicVars() {
    0 == psfTr
        ? ((psfTr = psCurTimeStamp + 259200), (psCurRunType = 10), saveLicSettingsContent())
        : psCurTimeStamp > psfTr && -1 != psfTr
          ? ((psfTr = -1), (psCurRunType = 11), saveLicSettingsContent())
          : -1 == psfTr && (psCurRunType = 11),
        0 == pswork &&
            -1 != psfTr &&
            (debug && console.log("This is trial, we can work!"), (pswork = 1), (psCurRunType = 10)),
        debug && console.log("ex-pire:" + psexp),
        20 == pslicID.length &&
            psexp &&
            psexp > 0 &&
            (debug && console.log("WE ARE HERE:" + psexp),
            !(psCurTimeStamp > psexp || 1 != psactive) || (psscr != psThisScr && "fp" != psscr)
                ? psscr == psThisScr
                    ? ((pswork = 1), (psCurRunType = 1))
                    : "fp" == psscr
                      ? ((pswork = 1), (psCurRunType = 2))
                      : (psCurRunType = 99)
                : psCurTimeStamp - psexp > 259200 || 1 != psactive || (psCurTimeStamp > psexp && 1 == psrenewCanc)
                  ? ((pswork = 0), (psCurRunType = 9))
                  : psscr == psThisScr
                    ? ((pswork = 1), (psCurRunType = 5))
                    : "fp" == psscr
                      ? ((pswork = 1), (psCurRunType = 6))
                      : (psCurRunType = 99)),
        pswork ? ((verType = 0), (verFree = !1)) : ((verType = 1), (verFree = !0)),
        debug &&
            (console.log("psCurRunType=" + psCurRunType),
            console.log(
                "TODO pswork=" +
                    pswork +
                    ". TEST if license expired + trial and if trial expired and license NOT present at all"
            ));
}
function psupdateFrameWithNewLicenseInfo(e) {
    if (_psShowLicFrame && $(".licDiv").length > 0) {
        debug && console.log("WE ARE UPDATING THE SCREEN!!!!!!!!========================================="),
            (psdivtitle = ">> License NOT active. Click here to manage your license <<"),
            1 == psCurRunType || 2 == psCurRunType || 5 == psCurRunType || 6 == psCurRunType
                ? (psdivtitle = ">> PAID version. Click here to manage your license <<")
                : 9 == psCurRunType
                  ? (psdivtitle = ">> PAID version NOT Active. Click here to manage your license <<")
                  : -1 == psfTr
                    ? (psdivtitle = ">> FREE TRIAL ENDED! Click here to manage your license <<")
                    : psfTr > 0 && (psdivtitle = ">> FREE TRIAL. Click here to manage your license <<");
        var t = "",
            r =
                '<b>Try any of our scripts for 3 days for free and then purchase a license on <a href="https://www.invitelikecomment.com/en/" target="_blank">our website</a>.</b>';
        2021 == year &&
            month < 6 &&
            (t =
                '<br><b>Paid already</b> using Chrome Store and your subscription didn\'t expire? <a href="#" id="togglePaidAlready">Read more</a>.<br><span id="paidAlready">We try to get your payment and allow you to use script automatically, but if that didn\'t work for you, send an email to us: <a target="_blank" href="mailto:' +
                _email +
                "?subject=Request for paid license: " +
                api.runtime.getManifest().name +
                '">' +
                _email +
                '</a>, write 2 things:<br>- email you use in Chrome Store<br>- ID of the payment (you can find it in the purchase confirmation email or <a href="https://payments.google.com/" target="_blank">here</a>).<br>We will reply in less than 1 day!</span>'),
            -1 == psfTr &&
                "" == pslicID &&
                (r =
                    '<b>Free trial is over, purchase a license on <a href="https://www.invitelikecomment.com/en/" target="_blank">our website</a>.</b>'),
            2021 == year &&
                month < 6 &&
                (r =
                    '<b>Starting from February 1, Google doesn\'t accept chrome store payments so we moved to license API. Now you can try any of our scripts for 3 days for free and then purchase your license on <a href="https://www.invitelikecomment.com/en/" target="_blank">our website</a>.</b>'),
            showEmailChangeSettings() && ((r = ""), (t = ""));
        var i =
                (20 == pslicID.length
                    ? "Your license code:"
                    : "Insert the license code (lost it? Use email if you added it previously):") +
                '<br>\n<input name="tab_license_insert" value="' +
                pslicID +
                '" type="text" style="width:170px;text-align: center;padding: 5px;"><button type="button" class="saveLic">Save</button><br><b>You can purchase it on <a href="https://www.invitelikecomment.com/en/" target="_blank">our website</a>.</b>',
            n =
                '<b><span class="red">Trial is over</span> you need to purchase the script to use ALL features. Or open list of likers and run it to scan only 1 post at a time.</b>';
        if (psfTr > 0) {
            var o = psfTr - psCurTimeStamp;
            debug && console.log(o),
                o > 259200 && ((psfTr = psCurTimeStamp + 259200), (o = 259200)),
                (n =
                    '<b><span class="red">FREE 3 DAYS TRIAL is now active</span>, so try the script without limitations (SAME as paid version).<br><span class="red">Trial expires in ' +
                    (o = o < 86400 ? "less than 1 day." : Math.round(o / 86400) + " days.") +
                    "</span></b>");
        }
        if ((debug && console.log("psCurRunType=" + psCurRunType), 99 == psCurRunType))
            n = _psLicScripts[psscr]
                ? '<b><span class="red">WRONG SCRIPT for this license</span>! This is a license for ' +
                  _psLicScripts[psscr] +
                  '.</b> Open <a href="https://www.invitelikecomment.com/en/" target="_blank">our website</a> and download the correct script. If you purchased a wrong license, send us an email: ' +
                  _email
                : '<b><span class="red">WRONG SCRIPT for this license!</span></b> Check the license you purchased or contact us via email ' +
                  _email;
        else if (showEmailChangeSettings()) {
            1 == psCurRunType &&
                (n = '<span class="green"><b>License status:</b> ' + _psLicScripts[psscr] + " ACTIVE.</span>"),
                2 == psCurRunType && (n = '<span class="green"><b>License status:</b> Full Pack ACTIVE.</span>'),
                5 == psCurRunType &&
                    (n =
                        '<span class="green"><b>License status:</b> ' +
                        _psLicScripts[psscr] +
                        " expiring soon...</span>"),
                6 == psCurRunType &&
                    (n = '<span class="green"><b>License status:</b> Full Pack expiring soon...</span>'),
                9 == psCurRunType &&
                    (n =
                        1 == psactive
                            ? '<span class="red"><b>License status:</b> EXPIRED!</span>'
                            : '<span class="red"><b>License status:</b> NOT ACTIVE!</span>');
            var a = new Date(1e3 * psexp);
            (n =
                n +
                "<br><b>Expire date:</b> " +
                a.getDate() +
                " " +
                monthNames[a.getMonth()] +
                " " +
                a.getFullYear() +
                ".\n\t<br>"),
                "i" == pstype && (n += "<b>License type:</b> Individual (NO business).<br>"),
                "b" == pstype && (n += "<b>License type:</b> Business (3 users).<br>"),
                "c" == pstype && (n += "<b>License type:</b> Corporate (10 users).<br>"),
                (n += "<b>License duration:</b> "),
                "1m" == psdura && (n += "1 month."),
                "1y" == psdura && (n += "1 year."),
                "2y" == psdura && (2099 == a.getFullYear() ? (n += "Forever.") : (n += "2 years.")),
                1 == psrenewCanc &&
                    "2y" != psdura &&
                    (n =
                        n +
                        ' <b><span class="red">You have canceled your subscription! If you have any problems with the script - contact us via email: ' +
                        _email +
                        "</b></span>");
        }
        psmessagelast.length > 1 &&
            (n =
                psmessagelast == api.i18n.getMessage("pLocN" + getNrLoc(3))
                    ? n +
                      '<br>Last message received from the verification server: <span class="green">' +
                      psmessagelast +
                      "</span>."
                    : n +
                      '<br>Last message received from the verification server: <span class="red"><b>' +
                      psmessagelast +
                      "</b></span>."),
            "" != pslicID &&
                20 == pslicID.length &&
                ((i =
                    (20 == pslicID.length
                        ? "Your license code:"
                        : "Insert the license code (lost it? Use email if you added it previously):") + "<br>"),
                showEmailChangeSettings()
                    ? ((i =
                          i +
                          '<input name="tab_license_insert" value="' +
                          pslicID +
                          '" type="text" style="width:170px;text-align: center;padding: 5px;" disabled><button type="button" class="delLic">Remove license</button><div class="borderLic">'),
                      ("" != psemailID && -1 != psemailID.indexOf("@")) ||
                          (i +=
                              '<span class="green"><b>Add your email to restore the code if you lose it</b></span> (change PC or browser).<br>'),
                      (i =
                          i +
                          '<label for="email">Enter your email:</label>\n\t<input type="email" id="ps_email" name="email" value="' +
                          psemailID +
                          '">\n\t<br>\n\t<input type="checkbox" id="ps_subscription"' +
                          (1 == psNotif1 ? " checked" : "") +
                          "> Receive email 1 week before " +
                          ("2y" == psdura ? "the license expires" : "the subscription expires") +
                          '\n\t<br>\n\t<input type="checkbox" id="ps_news"' +
                          (1 == psNotif2 ? " checked" : "") +
                          '> Receive important news about our scripts (rarely, max 2-3 per YEAR!)\n\t<br><b>We will never use/sell/share your email.</b> The main reason is to help you restore the code if you lose it.\n\t</div>\n\t<button type="button" class="saveLic wide">Save</button>'))
                    : (i =
                          i +
                          '<input name="tab_license_insert" value="' +
                          pslicID +
                          '" type="text" style="width:170px;text-align: center;padding: 5px;"><button type="button" class="saveLic">Save</button>'));
        var s =
            '<p style="margin:0;">\n<a href="" id="pslicA"><span id="licDivTitle">' +
            psdivtitle +
            '</span></a>\n</p>\n\n<div id="fp_att" style="text-align:left;">' +
            r +
            "\n" +
            t +
            "\n\n\n<br>\n<center>\n" +
            i +
            "\n</center>\n<br>\n\n" +
            n +
            "\n</div>";
        $(".licDiv").html(""),
            $(".licDiv").append(s),
            $(".saveLic").length > 0 &&
                $(".saveLic").click(function () {
                    saveLicense();
                }),
            $(".delLic").length > 0 &&
                $(".delLic").click(function () {
                    delLicense();
                }),
            $("#pslicA").length > 0 &&
                $("#pslicA").click(function (e) {
                    e.preventDefault(), openCloseDivLic();
                }),
            $("#pslicA").length > 0 && e && $("#pslicA")[0].click(),
            $("#ps_subscription,#ps_news").change(function () {
                psSaveButtonEnabled ||
                    ($(".saveLic").length > 0 &&
                        (clearTimeout(psTimerSaveButton),
                        (psSaveButtonEnabled = !0),
                        $(".saveLic").html("Save"),
                        $(".saveLic").prop("disabled", !1)));
            }),
            $('input[name="tab_license_insert"],#ps_email').on("input", function (e) {
                psSaveButtonEnabled ||
                    ($(".saveLic").length > 0 &&
                        (clearTimeout(psTimerSaveButton),
                        (psSaveButtonEnabled = !0),
                        $(".saveLic").html("Save"),
                        $(".saveLic").prop("disabled", !1)));
            }),
            $("#paidAlready").length > 0 &&
                $("#togglePaidAlready").click(function (e) {
                    e.preventDefault();
                    var t = $("#paidAlready");
                    "block" === t.css("display") ? t.css("display", "none") : t.css("display", "block");
                }),
            $(".licDiv").show();
    }
}
function showEmailChangeSettings() {
    return (
        debug && console.log("psCurRunType=" + psCurRunType),
        1 == psCurRunType || 2 == psCurRunType || 5 == psCurRunType || 6 == psCurRunType || 9 == psCurRunType
    );
}
function getLicVarFromBackground(e) {
    psShowWarningNotification(
        10,
        "We are validating your license, wait few seconds... If it takes too long - try again later. Do not use VPN."
    );
}
function getLicVarFromBackgroundOLD(e) {
    debug && console.log(e);
    var t = psexp;
    (psexp = e.psexp),
        (psrenewCanc = e.psrenewCanc),
        (pslicID = e.pslicID),
        (psemailID = e.psemailID),
        (psNotif1 = e.psNotif1),
        (psNotif2 = e.psNotif2),
        (psmessagelast = e.psmessagelast),
        (psscr = e.psscr),
        (pstype = e.pstype),
        (psdura = e.psdura),
        (psactive = e.psactive),
        calcLicVars(),
        psupdateFrameWithNewLicenseInfo(!0),
        cleanWarningNotification(),
        psupdateFrameWithNewLicenseInfo(!0),
        (1 == psCurRunType || 2 == psCurRunType) &&
            0 == t &&
            psexp > 0 &&
            ("" == psemailID
                ? alert(api.i18n.getMessage("pLocN" + getNrLoc(5)))
                : alert(api.i18n.getMessage("pLocN" + getNrLoc(6))));
}
function psShowWarningNotification(e, t) {
    if ((clearTimeout(notifTimerRelease), $(".warning-notification").length > 0)) {
        var r = '<p style="margin:0;">\n\t' + t + "\n\t</p>";
        $(".warning-notification").html(""), $(".warning-notification").append(r), $(".warning-notification").show();
    }
    notifTimerRelease = setTimeout(function () {
        cleanWarningNotification();
    }, 1e3 * e);
}
function cleanWarningNotification() {
    clearTimeout(notifTimerRelease),
        $(".warning-notification").length > 0 &&
            ($(".warning-notification").html(""), $(".warning-notification").hide());
}
function getLicVarFromBackgroundEMAILrestore(e) {
    psShowWarningNotification(10, "We are searching for your license..");
}
function getLicVarFromBackgroundEMAILrestoreOLD(e) {
    debug && console.log(e),
        (pslicID = ""),
        (psCurRunType = 0),
        (pswork = 0),
        e.result && e.result.length > 0 && e.message
            ? alert(e.result + ": " + e.message)
            : alert("UNKNOWN ERROR: if you see this and didn't received the email - contact us at: " + _email),
        (psmessagelast = e.message),
        calcLicVars(),
        psupdateFrameWithNewLicenseInfo(!0),
        cleanWarningNotification();
}
function cleanLicVariables() {
    (psexp = 0),
        (psrenewCanc = 0),
        (pslicID = ""),
        (psemailID = ""),
        (psNotif1 = 1),
        (psNotif2 = 0),
        (psmessagelast = ""),
        (psscr = ""),
        (pstype = ""),
        (psdura = ""),
        (psactive = 0),
        (pswork = 0),
        (psCurRunType = 0);
}
function removeLicense() {
    cleanLicVariables(),
        api.runtime.sendMessage({ mode: "resLic" }, function (e) {
            updAfterRemove(e);
        });
}
function updAfterRemove(e) {
    calcLicVars(), psupdateFrameWithNewLicenseInfo(!0);
}
function saveLicense() {
    -1 == $('input[name="tab_license_insert"]').val().trim().indexOf('"') &&
    -1 == $('input[name="tab_license_insert"]').val().trim().indexOf("'") &&
    $('input[name="tab_license_insert"]').val().trim().length > 1
        ? 20 == $('input[name="tab_license_insert"]').val().trim().length ||
          $('input[name="tab_license_insert"]').val().trim().indexOf("@") > 0
            ? (pslicID != $('input[name="tab_license_insert"]').val().trim() && cleanLicVariables(),
              (pslicID = $('input[name="tab_license_insert"]').val().trim()),
              $('input[name="tab_license_insert"]').val(pslicID),
              _psmaxtries1 > 6 && parseInt(Math.floor(Date.now() / 1e3)) < _psmaxtries2 + 30
                  ? alert(api.i18n.getMessage("pLocN" + getNrLoc(7)))
                  : ($("#ps_email").length > 0 && (psemailID = $("#ps_email").val().trim()),
                    $("#ps_subscription").length > 0 && (psNotif1 = $("#ps_subscription").prop("checked") ? 1 : 0),
                    $("#ps_news").length > 0 && (psNotif2 = $("#ps_news").prop("checked") ? 1 : 0),
                    _psmaxtries1++,
                    (_psmaxtries2 = parseInt(Math.floor(Date.now() / 1e3))),
                    -1 == psemailID.indexOf("@") && (psemailID = ""),
                    pslicID.indexOf("@") > 0
                        ? api.runtime.sendMessage(
                              {
                                  mode: "vLic",
                                  pslicID: pslicID,
                                  psemailID: psemailID,
                                  psNotif1: psNotif1,
                                  psNotif2: psNotif2,
                              },
                              function (e) {
                                  getLicVarFromBackgroundEMAILrestore(e);
                              }
                          )
                        : api.runtime.sendMessage(
                              {
                                  mode: "vLic",
                                  pslicID: pslicID,
                                  psemailID: psemailID,
                                  psNotif1: psNotif1,
                                  psNotif2: psNotif2,
                              },
                              function (e) {
                                  getLicVarFromBackground(e);
                              }
                          )))
            : $('input[name="tab_license_insert"]').val().trim().length < 2
              ? alert(api.i18n.getMessage("pLocN" + getNrLoc(8)))
              : alert(api.i18n.getMessage("pLocN" + getNrLoc(9)))
        : 20 == pslicID.length && "" == $('input[name="tab_license_insert"]').val().trim()
          ? delLicense()
          : alert(api.i18n.getMessage("pLocN" + getNrLoc(10)));
}
function delLicense() {
    psexp > psCurTimeStamp && 1 == psactive
        ? confirm(api.i18n.getMessage("pLocN" + getNrLoc(11))) && removeLicense()
        : removeLicense();
}
function openCloseDivLic() {
    $("#fp_att").is(":visible")
        ? ($("#fp_att").hide(), $("#licDivTitle").text(psdivtitle))
        : ($("#fp_att").show(), $("#licDivTitle").text(">> Click here to CLOSE license menu <<"));
}
function changeSaveButton(e) {
    e &&
        (psTimerSaveButton = setTimeout(function () {
            $(".saveLic").length > 0
                ? ((psSaveButtonEnabled = !1), $(".saveLic").html("Saved!"), $(".saveLic").prop("disabled", !0))
                : ((psSaveButtonEnabled = !0), $(".saveLic").html("Save"), $(".saveLic").prop("disabled", !1));
        }, 400));
}
function getNrLoc(e) {
    return e;
}
function checkFbLimitPopup() {
    return $('div:contains("It looks like you were misusing this feature by going too fast")').length > 0;
}
function s(e) {
    return null == e ? "" : String(e);
}
function sLower(e) {
    return s(e).toLowerCase();
}
function startsWithSafe(e, t) {
    return sLower(e).startsWith(sLower(t));
}
function includesSafe(e, t) {
    return sLower(e).includes(sLower(t));
}
function attrSafe(e, t) {
    return e ? s(e.getAttribute ? e.getAttribute(t) : $(e).attr(t)) : "";
}
function textSafe(e) {
    return e ? s(void 0 !== e.textContent ? e.textContent : $(e).text()) : "";
}
function phraseSafe(e) {
    return sLower(getLocalizedPhrase ? getLocalizedPhrase(e) : "");
}
function castToLowerSafe(e) {
    return sLower(e);
}
function $attr(e, t) {
    return s($(e).attr(t));
}
function $text(e) {
    return s($(e).text());
}
listenerInit && FileAlreadyLoadedThisIsNOTerror(),
    (listenerInit = !0),
    api.runtime.onMessage.addListener(function (e, t) {
        "getLicVarFromBackgroundOLD" == e.code && getLicVarFromBackgroundOLD(e),
            "getLicVarFromBackgroundEMAILrestoreOLD" == e.code && getLicVarFromBackgroundEMAILrestoreOLD(e);
    });
