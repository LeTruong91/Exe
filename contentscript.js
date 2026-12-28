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
            more: ["More"],
            more2: ["Member actions"],
            removeInvite: ["Remove invitation", "Remove invite"],
            unblock: ["Unblock"],
            unban: ["Unban"],
            remBlock: ["Remove Block"],
            unSuspend: ["Unsuspend member"],
            sendReminder: ["Send reminder"],
            addFriend: ["Add Friend"],
            like: ["with Like"],
            deleteOwnPost: ["Delete post"],
            deletePost: ["Remove post"],
            deletePost2: ["Delete"],
            deleteConfirm1: ["Delete"],
            deleteConfirm2: ["Confirm"],
            approve: ["Approve"],
            decline: ["Decline"],
            deny: ["Deny"],
            publish: ["Publish"],
            keep: ["Keep"],
            ignore: ["Ignore"],
            delete: ["Delete"],
            remove: ["Remove"],
            pending_posts: ["Pending approvals"],
            pending_posts2: ["Pending posts"],
            pending_posts3: ["Pending"],
            alerted: ["Keyword Alerts"],
            alerted2: ["Moderation alerts"],
            potSpam: ["Potential spam"],
            member_reported_content: ["Member-Reported Content"],
            removeMember: ["Remove member"],
            blockFromGroup: ["Block from group"],
            banFromGroup: ["Ban from group"],
            confirm: ["Confirm"],
            removeNext: ["Next"],
            moderator: ["Moderator"],
            administrator: ["Admin"],
            ok: ["OK"],
            removePostPreapproval: ["Remove post preapproval", "Remove post pre-approval"],
            removeMemberInvite: ["Remove invite", "Remove invitation"],
            confirmRemPostPreapproval: ["Remove preapproval", "Remove Pre-approval"],
        },
        de: {
            lan: "de",
            more: ["Mehr"],
            more2: ["Aktionsmenü für"],
            removeInvite: ["Einladung entfernen"],
            unblock: ["Nicht mehr blockieren"],
            sendReminder: ["Erinnerung senden"],
            addFriend: ["Freund/in hinzufügen"],
            like: ["Gefällt mir"],
            deleteOwnPost: ["Beitrag löschen"],
            deletePost: ["Beitrag entfernen"],
            deleteConfirm1: ["Löschen"],
            deleteConfirm2: ["Bestätigen"],
            approve: ["Genehmigen"],
            decline: ["Ablehnen"],
            keep: ["Keep"],
            ignore: ["Ignorieren"],
            delete: ["Delete"],
            remove: ["Entfernen"],
            pending_posts: ["Freizugebende Beiträge"],
            alerted: ["Keyword-Warnungen"],
            member_reported_content: ["Von Mitgliedern gemeldete Inhalte"],
            removeMember: ["Mitglied entfernen"],
            confirm: ["Bestätigen"],
            moderator: ["Moderator"],
            administrator: ["Administrator"],
            ok: ["OK"],
            removePostPreapproval: ["Vorabgenehmigung von Beiträgen entfernen"],
            confirmRemPostPreapproval: ["Vorabgenehmigung entfernen"],
        },
        es: {
            lan: "es",
            more: ["Más"],
            more2: ["Menú de acciones"],
            removeInvite: ["Eliminar invitación"],
            unblock: ["Desbloquear"],
            sendReminder: ["Enviar recordatorio"],
            addFriend: ["Añadir"],
            like: ["Me gusta"],
            deleteOwnPost: ["Eliminar publicación"],
            deletePost: ["Eliminar publicación"],
            deleteConfirm1: ["Eliminar"],
            deleteConfirm2: ["Confirmar"],
            approve: ["Aprobar"],
            decline: ["Rechazar"],
            keep: ["Keep"],
            ignore: ["Ignorar"],
            delete: ["Delete"],
            remove: ["Eliminar"],
            pending_posts: ["Publicaciones pendientes"],
            alerted: ["Alertas de palabra clave"],
            member_reported_content: ["Contenido denunciado por miembros"],
            removeMember: ["Eliminar miembro"],
            confirm: ["Confirmar"],
            moderator: ["Moderador"],
            administrator: ["Administrador"],
            ok: ["OK"],
            removePostPreapproval: ["Eliminar aprobación previa de la publicación"],
            confirmRemPostPreapproval: ["Eliminar aprobación previa"],
        },
        fr: {
            lan: "fr",
            more: ["Plus"],
            more2: ["Menu d’actions"],
            removeInvite: ["Retirer l’invitation"],
            unblock: ["Débloquer"],
            sendReminder: ["Envoyer un rappel"],
            addFriend: ["Ajouter"],
            like: ["avec J’aime"],
            deleteOwnPost: ["Supprimer la publication"],
            deletePost: ["Supprimer la publication"],
            deleteConfirm1: ["Supprimer"],
            deleteConfirm2: ["Confirmer"],
            approve: ["Approuver"],
            decline: ["Refuser"],
            keep: ["Keep"],
            ignore: ["Ignorer"],
            delete: ["Delete"],
            remove: ["Supprimer"],
            pending_posts: ["Publications en attente"],
            alerted: ["Alertes de mots-clés"],
            member_reported_content: ["Contenu signalé par un membre"],
            removeMember: ["Supprimer le membre"],
            confirm: ["Confirmer"],
            moderator: ["Modérateur"],
            administrator: ["Administrateur"],
            ok: ["OK"],
            removePostPreapproval: ["Supprimer la pré-approbation de la publication"],
            confirmRemPostPreapproval: ["Supprimer la pré-approbation"],
        },
        it: {
            lan: "it",
            more: ["Altre"],
            more2: ["Menu delle azioni"],
            removeInvite: ["Rimuovi invito"],
            unblock: ["Sblocca"],
            sendReminder: ["Invia promemoria"],
            addFriend: ["Aggiungi"],
            like: ["Mi piace"],
            deleteOwnPost: ["Elimina post"],
            deletePost: ["Rimuovi il post"],
            deleteConfirm1: ["Elimina"],
            deleteConfirm2: ["Conferma"],
            approve: ["Approva"],
            decline: ["Rifiuta"],
            keep: ["Keep"],
            ignore: ["Ignora"],
            delete: ["Delete"],
            remove: ["Rimuovi"],
            pending_posts: ["Post in sospeso"],
            alerted: ["Avvisi per parole chiave"],
            member_reported_content: ["Contenuti segnalato dai membri"],
            removeMember: ["Rimuovi persona"],
            confirm: ["Conferma"],
            moderator: ["Moderatore"],
            administrator: ["Amministratore"],
            ok: ["OK"],
            removePostPreapproval: ["Rimuovi la preapprovazione dei post"],
            confirmRemPostPreapproval: ["Rimuovi la preapprovazione"],
        },
        pl: {
            lan: "pl",
            more: ["Więcej"],
            more2: ["Menu działań"],
            removeInvite: ["Usuń zaproszenie"],
            unblock: ["Odblokuj"],
            sendReminder: ["Wyślij przypomnienie"],
            addFriend: ["Dodaj"],
            like: ["Lubię to!"],
            deleteOwnPost: ["Usuń post"],
            deletePost: ["Usuń postUsuń"],
            deleteConfirm1: ["Usuń"],
            deleteConfirm2: ["Potwierdź"],
            approve: ["Zatwierdź"],
            decline: ["Odrzuć"],
            keep: ["Keep"],
            ignore: ["Zignoruj"],
            delete: ["Delete"],
            remove: ["Usuń"],
            pending_posts: ["Oczekujące posty"],
            alerted: ["Alerty słów kluczowych"],
            member_reported_content: ["Materiały zgłoszone przez członków grupy"],
            removeMember: ["Usuń członka grupy"],
            confirm: ["Potwierdź"],
            moderator: ["Moderator"],
            administrator: ["Administrator"],
            ok: ["OK"],
            removePostPreapproval: ["Usuń wstępne zatwierdzanie postów"],
            confirmRemPostPreapproval: ["Usuń wstępne zatwierdzanie"],
        },
        pt: {
            lan: "pt",
            more: ["Mais"],
            more2: ["Menu de ações"],
            removeInvite: ["Remover convite"],
            unblock: ["Desbloquear"],
            sendReminder: ["Enviar lembrete"],
            addFriend: ["Adicionar"],
            like: ["Curtir"],
            deleteOwnPost: ["Excluir publicação"],
            deletePost: ["Remover publicação"],
            deleteConfirm1: ["Excluir"],
            deleteConfirm2: ["Confirmar"],
            approve: ["Aprovar"],
            decline: ["Recusar"],
            keep: ["Manter"],
            ignore: ["Ignorar"],
            delete: ["Delete"],
            remove: ["Remover"],
            pending_posts: ["Publicações pendentes"],
            alerted: ["Alertas de palavra-chave"],
            member_reported_content: ["Conteúdo denunciado por um membro"],
            removeMember: ["Remover membro"],
            confirm: ["Confirmar"],
            moderator: ["Moderador"],
            administrator: ["Administrador"],
            ok: ["OK"],
            removePostPreapproval: ["Remover pré-aprovação de publicação"],
            confirmRemPostPreapproval: ["Remover pré-aprovação"],
        },
        ru: {
            lan: "ru",
            more: ["Больше"],
            more2: ["Меню действий"],
            removeInvite: ["Удалить приглашение"],
            unblock: ["Разблокировать"],
            sendReminder: ["Отправить напоминание"],
            addFriend: ["Добавить"],
            like: ["Нравится"],
            deleteOwnPost: ["Удалить публикацию"],
            deletePost: ["Удалить публикацию"],
            deleteConfirm1: ["Удалить"],
            deleteConfirm2: ["Подтвердить"],
            approve: ["Одобрить"],
            decline: ["Отклонить"],
            keep: ["Оставить"],
            ignore: ["Игнорировать"],
            delete: ["Удалить"],
            remove: ["Удалить"],
            pending_posts: ["Публикации на рассмотрении"],
            alerted: ["Оповещения по ключевым словам"],
            member_reported_content: ["Материалы с жалобами от участников"],
            removeMember: ["Удалить участника"],
            confirm: ["Подтвердить"],
            moderator: ["Модератор"],
            administrator: ["Администратор"],
            ok: ["OK"],
            removePostPreapproval: ["Отменить предварительное одобрение"],
            confirmRemPostPreapproval: ["Отменить предварительное одобрение"],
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
    var mtotalInvited,
        totalPostsElaborated,
        scriptIsRunning,
        notif_other_tab,
        _timer,
        TotalClicksForAllTime,
        FirstInstalled,
        reviewLeft,
        temporaryPro,
        p1_1,
        p1_2,
        p2_1,
        p2_2,
        p3_1,
        p3_2,
        p4_1,
        p4_2,
        tab3_elab_posts_1,
        tab3_elab_posts_2,
        tab3_elab_posts_3,
        tab3_elab_posts_4,
        tab3_elab_posts_5,
        tab3_approve_posts_phrase_1,
        tab3_approve_posts_phrase_2,
        tab3_elab_posts_more_reports,
        tab3_elab_posts_block_member_rep,
        tab3_elab_posts_viceversaApproveDecline,
        tab1_scroll_page,
        tab1_scroll_page_nr,
        tab1_skip_from_top,
        tab1_skip_from_top_nr,
        tab1_reminders_limit_per_run,
        tab1_reminder_ignore_days,
        tab2_skip_remove_pages,
        tab2_removePostPreapproval,
        tab2_removeBanMember,
        tab2_removeInviteMember,
        tab2_deleteActivity,
        tab2_block_member,
        tab2_block_member_future_account,
        tab2_block_member_ALL_groups,
        tab2_remove_limit_per_run,
        tab2_auto_restart,
        tab2_auto_restart_minutes,
        tab2_remove_exclusion,
        tab2_remove_exclusion_text,
        tab2_remove_inclusion_invitedMember,
        tab2_remove_by_list_only,
        tab2_remove_by_list_only_text,
        tab3_auto_restart,
        tab3_auto_restart_minutes,
        tab3_limit_per_run,
        tab3_approve_by_text,
        tab3_approve_by_age,
        tab3_approve_age_q,
        tab3_decline_others,
        tab3_approve_phrases,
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
        tab2_remove_exclusion_textArr = Array(),
        tab2_remove_inclusion_invitedMemberArr = Array(),
        tab2_remove_by_list_only_textArr = Array(),
        tab3_approve_phrasesArr = Array(),
        tab3_approve_posts_phrase_1Arr = Array(),
        tab3_approve_posts_phrase_2Arr = Array(),
        tab4_posts_exclusion_textArr = Array(),
        unblockMembersWorkingNow = !1,
        tab8MembersRestartAfterReload = !1,
        clickButtonFromMenu = !1,
        declineAndBlockNowVar = !1,
        obj = {};
    obj.remindListSent = new Object();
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
        1 != scriptIsRunning || ("undefined" != typeof forceMemberRemove && "undefined" == typeof iconClicked))
    ) {
        debug && console.log("we start the script from 0"), (scriptIsRunning = 1);
        var popup = null;
        function read_def_values() {
            (p1_1 = 2),
                (p1_2 = 7),
                (p2_1 = 2),
                (p2_2 = 7),
                (p3_1 = 2),
                (p3_2 = 7),
                (p4_1 = 2),
                (p4_2 = 7),
                (tab1_scroll_page = !1),
                (tab1_scroll_page_nr = 30),
                (tab1_skip_from_top = !0),
                (tab1_skip_from_top_nr = 0),
                (tab1_reminders_limit_per_run = 490),
                (tab1_reminder_ignore_days = 30),
                (tab2_skip_remove_pages = !0),
                (tab2_removePostPreapproval = !1),
                (tab2_removeBanMember = !1),
                (tab2_removeInviteMember = !1),
                (tab2_deleteActivity = !1),
                (tab2_block_member = !1),
                (tab2_block_member_future_account = !1),
                (tab2_block_member_ALL_groups = !1),
                (tab2_remove_limit_per_run = 30),
                (tab2_auto_restart = !1),
                (tab2_auto_restart_minutes = 1),
                (tab2_remove_exclusion = !1),
                (tab2_remove_exclusion_text = ""),
                (tab2_remove_inclusion_invitedMember = ""),
                (tab2_remove_by_list_only = !1),
                (tab2_remove_by_list_only_text = ""),
                (tab3_auto_restart = !1),
                (tab3_auto_restart_minutes = 0.1),
                (tab3_limit_per_run = 490),
                (tab3_approve_phrases = ""),
                (tab3_approve_by_text = !1),
                (tab3_approve_by_age = !1),
                (tab3_approve_age_q = 2018),
                (tab3_decline_others = !1),
                (tab3_elab_posts_1 = !1),
                (tab3_elab_posts_2 = !1),
                (tab3_elab_posts_3 = !1),
                (tab3_elab_posts_4 = !1),
                (tab3_elab_posts_5 = !1),
                (tab3_approve_posts_phrase_1 = ""),
                (tab3_approve_posts_phrase_2 = ""),
                (tab3_elab_posts_more_reports = !1),
                (tab3_elab_posts_block_member_rep = !1),
                (tab3_elab_posts_viceversaApproveDecline = !1),
                (tab4_auto_restart = !1),
                (tab4_auto_restart_minutes = 0.1),
                (tab4_limit_per_run = 490),
                (tab4_posts_exclusion = !1),
                (tab4_posts_exclusion_text = ""),
                (tab4_posts_ignoreByLike = !1),
                (tab4_posts_ignoreByLikeQ = 0),
                (tab4_posts_ignoreByMoreLess = "more");
        }
        (mtotalInvited = 0),
            (totalPostsElaborated = 0),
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
            api.storage.local.get({ tab2_remove_by_list_only: !1, tab2_remove_by_list_only_text: "" }, function (e) {
                e &&
                    ((tab2_remove_by_list_only = e.tab2_remove_by_list_only),
                    (tab2_remove_by_list_only_text = e.tab2_remove_by_list_only_text.toString()).length > 1 &&
                        (tab2_remove_by_list_only_textArr = tab2_remove_by_list_only_text.split(",").map(function (e) {
                            return e.trim();
                        })));
            }),
            api.storage.sync.get(
                {
                    notif_other_tab: !1,
                    p1_1: 2,
                    p1_2: 7,
                    p2_1: 2,
                    p2_2: 7,
                    p3_1: 2,
                    p3_2: 7,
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
                    tab1_scroll_page: !1,
                    tab1_scroll_page_nr: 30,
                    tab1_skip_from_top: !0,
                    tab1_skip_from_top_nr: 0,
                    tab1_reminders_limit_per_run: 490,
                    tab1_reminder_ignore_days: 30,
                    TotalClicksForAllTime: 0,
                    FirstInstalled: 0,
                    reviewLeft: !1,
                    tab2_skip_remove_pages: !0,
                    tab2_removePostPreapproval: !1,
                    tab2_removeBanMember: !1,
                    tab2_removeInviteMember: !1,
                    tab2_deleteActivity: !1,
                    tab2_block_member: !1,
                    tab2_block_member_future_account: !1,
                    tab2_block_member_ALL_groups: !1,
                    tab2_remove_limit_per_run: 490,
                    tab2_auto_restart: !1,
                    tab2_auto_restart_minutes: 0.1,
                    tab2_remove_exclusion: !1,
                    tab2_remove_exclusion_text: "",
                    tab2_remove_inclusion_invitedMember: "",
                    tab3_auto_restart: !1,
                    tab3_auto_restart_minutes: 0.1,
                    tab3_limit_per_run: 490,
                    tab3_approve_phrases: "",
                    tab3_approve_by_text: !1,
                    tab3_approve_by_age: !1,
                    tab3_approve_age_q: 2018,
                    tab3_decline_others: !1,
                    tab3_elab_posts_1: !1,
                    tab3_elab_posts_2: !1,
                    tab3_elab_posts_3: !1,
                    tab3_elab_posts_4: !1,
                    tab3_elab_posts_5: !1,
                    tab3_approve_posts_phrase_1: "",
                    tab3_approve_posts_phrase_2: "",
                    tab3_elab_posts_more_reports: !1,
                    tab3_elab_posts_block_member_rep: !1,
                    tab3_elab_posts_viceversaApproveDecline: !1,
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
                          Number(e.p1_2) >= Number(e.p1_1) && ((p1_1 = Number(e.p1_1)), (p1_2 = Number(e.p1_2))),
                          Number(e.p2_2) >= Number(e.p2_1) && ((p2_1 = Number(e.p2_1)), (p2_2 = Number(e.p2_2))),
                          Number(e.p3_2) >= Number(e.p3_1) && ((p3_1 = Number(e.p3_1)), (p3_2 = Number(e.p3_2))),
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
                          (tab1_scroll_page = e.tab1_scroll_page),
                          (tab1_scroll_page_nr = Number(e.tab1_scroll_page_nr)),
                          (tab1_skip_from_top = e.tab1_skip_from_top),
                          (tab1_skip_from_top_nr = Number(e.tab1_skip_from_top_nr)),
                          (tab1_reminders_limit_per_run = Number(e.tab1_reminders_limit_per_run)),
                          (tab1_reminder_ignore_days = Number(e.tab1_reminder_ignore_days)),
                          (tab2_skip_remove_pages = e.tab2_skip_remove_pages),
                          (tab2_removePostPreapproval = e.tab2_removePostPreapproval),
                          (tab2_removeBanMember = e.tab2_removeBanMember),
                          (tab2_removeInviteMember = e.tab2_removeInviteMember),
                          (tab2_deleteActivity = e.tab2_deleteActivity),
                          (tab2_block_member = e.tab2_block_member),
                          (tab2_block_member_future_account = e.tab2_block_member_future_account),
                          (tab2_block_member_ALL_groups = e.tab2_block_member_ALL_groups),
                          (tab2_remove_limit_per_run = Number(e.tab2_remove_limit_per_run)),
                          (tab2_auto_restart = e.tab2_auto_restart),
                          (tab2_auto_restart_minutes = Number(e.tab2_auto_restart_minutes)),
                          (tab2_remove_exclusion = e.tab2_remove_exclusion),
                          (tab2_remove_exclusion_text = e.tab2_remove_exclusion_text.toString()).length > 1 &&
                              ((tab2_remove_exclusion_textArr = tab2_remove_exclusion_text.split(",").map(function (e) {
                                  return e.trim();
                              })),
                              (tab2_remove_exclusion = !0)),
                          (tab2_remove_inclusion_invitedMember = e.tab2_remove_inclusion_invitedMember.toString())
                              .length > 1 &&
                              ((tab2_remove_inclusion_invitedMemberArr = tab2_remove_inclusion_invitedMember
                                  .split(",")
                                  .map(function (e) {
                                      return e.trim();
                                  })),
                              (tab2_remove_exclusion = !0)),
                          (tab3_auto_restart = e.tab3_auto_restart),
                          (tab3_auto_restart_minutes = Number(e.tab3_auto_restart_minutes)),
                          (tab3_limit_per_run = Number(e.tab3_limit_per_run)),
                          (tab3_approve_age_q = Number(e.tab3_approve_age_q)),
                          (tab3_approve_by_text = e.tab3_approve_by_text),
                          (tab3_approve_by_age = e.tab3_approve_by_age),
                          (tab3_decline_others = e.tab3_decline_others),
                          (tab3_approve_phrases = e.tab3_approve_phrases.toString()).length > 1 &&
                              (tab3_approve_phrasesArr = tab3_approve_phrases.split(",").map(function (e) {
                                  return e.trim();
                              })),
                          (tab3_elab_posts_1 = e.tab3_elab_posts_1),
                          (tab3_elab_posts_2 = e.tab3_elab_posts_2),
                          (tab3_elab_posts_3 = e.tab3_elab_posts_3),
                          (tab3_elab_posts_4 = e.tab3_elab_posts_4),
                          (tab3_elab_posts_5 = e.tab3_elab_posts_5),
                          (tab3_elab_posts_more_reports = e.tab3_elab_posts_more_reports),
                          (tab3_elab_posts_block_member_rep = e.tab3_elab_posts_block_member_rep),
                          (tab3_elab_posts_viceversaApproveDecline = e.tab3_elab_posts_viceversaApproveDecline),
                          (tab3_approve_posts_phrase_1 = e.tab3_approve_posts_phrase_1.toString()).length > 1 &&
                              (tab3_approve_posts_phrase_1Arr = tab3_approve_posts_phrase_1
                                  .split(",")
                                  .map(function (e) {
                                      return e.trim();
                                  })),
                          (tab3_approve_posts_phrase_2 = e.tab3_approve_posts_phrase_2.toString()).length > 1 &&
                              (tab3_approve_posts_phrase_2Arr = tab3_approve_posts_phrase_2
                                  .split(",")
                                  .map(function (e) {
                                      return e.trim();
                                  })),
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
                        api.storage.local.get(obj, function (e) {
                            for (var t in ((void 0 !== (obj = e).remindListSent && obj.remindListSent) ||
                                (obj.remindListSent = new Object()),
                            obj.remindListSent))
                                currentTimeInSec > obj.remindListSent[t] + 86400 * tab1_reminder_ignore_days &&
                                    delete obj.remindListSent[t];
                            "undefined" != typeof forceLoad && forceLoad
                                ? (debug && console.log("force load to refresh the page"),
                                  setTimeout(function () {
                                      1 == scriptIsRunning &&
                                          ((OLDcounter1 = "undefined" != typeof _counter1 ? _counter1 : 0),
                                          (OLDcounter2 = "undefined" != typeof _counter2 ? _counter2 : 0),
                                          (OLDcounter3 = "undefined" != typeof _counter3 ? _counter3 : 0),
                                          (OLDcounter4 = "undefined" != typeof _counter4 ? _counter4 : 0),
                                          (OLDcounter5 = "undefined" != typeof _counter5 ? _counter5 : 0),
                                          (OLDcounter6 = "undefined" != typeof _counter6 ? _counter6 : 0),
                                          (counter1 = "undefined" != typeof _counter1 ? _counter1 : 0),
                                          (counter2 = "undefined" != typeof _counter2 ? _counter2 : 0),
                                          (counter3 = "undefined" != typeof _counter3 ? _counter3 : 0),
                                          (counter4 = "undefined" != typeof _counter4 ? _counter4 : 0),
                                          (counter5 = "undefined" != typeof _counter5 ? _counter5 : 0),
                                          (counter6 = "undefined" != typeof _counter6 ? _counter6 : 0),
                                          (localBoolean1 = _localBoolean1),
                                          (localBoolean2 = _localBoolean2),
                                          2 == _run && ((fixEmail_cmarsh = 1), runScript21()),
                                          3 == _run &&
                                              ((approvePosts = localBoolean1),
                                              (declinePosts = localBoolean2),
                                              setTimeout(function () {
                                                  1 == scriptIsRunning && runScript31(counter5);
                                              }, 500)),
                                          4 == _run &&
                                              ((inputs3 = getElem("._1qkq ._4ks ._4-9 .mhm>a").filter(function () {
                                                  return (
                                                      $(this).attr("ajaxify") &&
                                                      $(this).attr("ajaxify").indexOf("queue=pending") >= 0
                                                  );
                                              })).length > 0
                                                  ? ($(inputs3)[0].click(),
                                                    setTimeout(function () {
                                                        1 == scriptIsRunning && runScript41();
                                                    }, 1800))
                                                  : runScript41()),
                                          5 == _run &&
                                              ((inputs3 = getElem("._1qkq ._4ks ._4-9 .mhm>a").filter(function () {
                                                  return (
                                                      $(this).attr("ajaxify") &&
                                                      $(this).attr("ajaxify").indexOf("queue=requests") >= 0
                                                  );
                                              })).length > 0
                                                  ? ($(inputs3)[0].click(),
                                                    setTimeout(function () {
                                                        1 == scriptIsRunning && runScript51();
                                                    }, 1800))
                                                  : runScript51()),
                                          6 == _run && runScript61(),
                                          7 == _run && runScript71(),
                                          8 == _run && runScript81(),
                                          9 == _run && runScript91(),
                                          11 == _run &&
                                              setTimeout(function () {
                                                  runScript112RestartedS();
                                              }, 1800));
                                  }, 3e3))
                                : "undefined" != typeof forceMemberRemove && forceMemberRemove
                                  ? (debug && console.log("we restart removing here-1"),
                                    api.runtime.sendMessage({ type: "removeMembersRestartedOK" }, function (e) {
                                        console.log("we restart removing here-2");
                                    }),
                                    debug && console.log("we restart removing here-3"),
                                    scriptJustStopped
                                        ? debug && console.log("we stopped it, so nothing here 1!")
                                        : (debug && console.log("we restart removing here-4"),
                                          _counter1 && (counter1 = _counter1),
                                          _TotalClicksForAllTime && (TotalClicksForAllTime = _TotalClicksForAllTime),
                                          debug && console.log("we restart removing here-5"),
                                          $("#popup-information").length > 0
                                              ? (debug && console.log("we have a popup already, just continue 1!"),
                                                tab8_start_processAUTORESTART(0))
                                              : unblockMembersWorkingNow ||
                                                (debug && console.log("NO popup, restart!"),
                                                (tab8MembersRestartAfterReload = !0),
                                                runScript81())))
                                  : (debug && console.log("start here just start"), just_start());
                        });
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
    document.getElementsByTagName("head")[0];
    var e = document.getElementsByTagName("body")[0],
        t = document.createElement("div");
    var r = "";
    isThisNewFbDesign2020() &&
        (r =
            '<br><input type="checkbox" id="tab2_deleteActivity"><label><span style="color:green"><b>Also delete activity.</b></span></label><br><input type="checkbox" id="tab2_block_member"><label><span style="color:green"><b>Also ban member.</b></span></label><br><input type="checkbox" id="tab2_block_member_future_account"><label><span style="color:green"><b>NEW: Also ban his future accounts.</b></span></label><br><input type="checkbox" id="tab2_block_member_ALL_groups"><label><span style="color:green"><b>NEW: Also remove from ALL groups you manage.</b></span></label>');
    var i = "";
    isThisNewFbDesign2020()
        ? (i =
              '<br>You can choose only one of the following:<br><input type="checkbox" id="tab2_removePostPreapproval"><label><span style="color:green"><b>Instead of removing the user, remove Post Preapproval permission.</b></span></label><br><input type="checkbox" id="tab2_removeBanMember"><label><span style="color:green"><b>Instead of removing user (if button is not available), BAN members from group.</b></span></label><br><input type="checkbox" id="tab2_removeInviteMember"><label><span style="color:green"><b>NEW: instead of removing user, remove INVITE to the group.</b> Additional filter, remove it only if next phrases (comma separated) are found, example: week,month,year (to remove someone invited more than a week ago):</span> <input name="tab2_remove_inclusion_invitedMember" value="" type="text" style="width:230px"></label><br><br><span class="red"><b>ATTENTION!</b> In the new Facebook design it may stop earlier due to facebook problems.</span> To fix this, just set the script to remove 5-10 users per run and then, after it stops, reload the page and autostart in 0.01 minutes. So those 2 settings will fix Facebook problems :)')
        : ((tab2_removePostPreapproval = !1), (tab2_removeBanMember = !1), (tab2_removeInviteMember = !1)),
        (tab2_settings_menu =
            '<br><div class="MainRemOptions" style="float: left;text-align: left;"><input type="checkbox" id="tab2_remove_exclusion"><label><span style="color:green"><b>Do not remove next users</b></span> (comma separated): <input name="tab2_remove_exclusion_text" value="" type="text" style="width:230px"></label><br><input type="checkbox" id="tab2_remove_by_list_only"><label><span style="color:green"><b>Remove ONLY next users</b></span> (comma separated): <input name="tab2_remove_by_list_only_text" value="" type="text" style="width:230px"></label> - users removed from the group are also removed from this list.</div><p style="margin-top: 0;text-align: left;">' +
            r +
            '<br><label><span style="color:green"><b>Remove max</b></span> <input name="tab2_remove_limit_per_run" value="490" type="number" style="width:60px"> members per run.</label><br><label><input type="checkbox" id="tab2_auto_restart"><span style="color:green"><b>After it stops, reload the page and autostart again after ~</b></span> <b><input name="tab2_auto_restart_minutes" value="120" type="number" style="width:40px"> minutes.</b></label>' +
            i);
    var n =
        '<br><input type="checkbox" id="tab3_elab_posts_more_reports"><label>For Member-Reported: only if at least 2 users reported the post</label><br><input type="checkbox" id="tab3_elab_posts_block_member_rep"><label>For Member-Reported: also block the user</label><br>';
    isThisNewFbDesign2020() &&
        (n =
            '<div style="display:none;"<br><input type="checkbox" id="tab3_elab_posts_more_reports"><label>For Member-Reported: only if at least 2 users reported the post</label><br><input type="checkbox" id="tab3_elab_posts_block_member_rep"><label>For Member-Reported: also block the user</label></div>'),
        (tab3_settings_menu =
            ' <label><span style="color:green"><b>Limit for one run:</b></span> <input name="tab3_limit_per_run" value="490" type="number" style="width:60px">.</label><br><label><input type="checkbox" id="tab3_auto_restart"><span style="color:green"><b>After it stops, reload the page and autostart again after ~</b></span> <b><input name="tab3_auto_restart_minutes" value="120" type="number" style="width:40px"> minutes.</b></label></p>\t\t\t\t\t\t\t<hr><p style="margin: 0;text-align: left;">1. Go to "Moderator Tools" and choose what you want to process:<br><label><input type="checkbox" id="tab3_elab_posts_1">Pending Posts</label> <label><input type="checkbox" id="tab3_elab_posts_2">Member-Reported</label> <label><input type="checkbox" id="tab3_elab_posts_3">Auto-Flagged</label> <label><input type="checkbox" id="tab3_elab_posts_4">Keyword Alerts</label> <label><input type="checkbox" id="tab3_elab_posts_5">Potential spam</label>.<br><b>Select only posts</b> where the text or title contains <input name="tab3_approve_posts_phrase_1" value="" type="text" style="width:200px"> and doesn\'t contain <input name="tab3_approve_posts_phrase_2" value="" type="text" style="width:200px"> (comma separated). Example: to select streams copy here "is live now" phrase.' +
            n +
            '<input style="display:none;" type="checkbox" id="tab3_elab_posts_viceversaApproveDecline"><label style="display:none;"><span style="color:red">NEW:</span> While approving selected posts - decline others; while declining selected posts - approve others (instead of just skipping posts that were not selected by your filter).</label></p><div class="fbe-actions fbe-button3"></div><div class="fbe-actions fbe-button4"></div><br><span class="red"><b>ATTENTION!</b> In the new Facebook design it may stop earlier due to facebook problems.</span> To fix this, just set the script to remove 10-20 posts per run and then, after it stops, reload the page and autostart in 0.01 minutes. So those 2 settings will fix Facebook problems :)\t\t\t\t\t\t\t\t<hr><p style="margin: 0;text-align: left;">2. Open "Moderator Tools" and choose "Member requests", use Facebook filters (new UI).<br><input type="checkbox" id="tab3_approve_by_text"><label><span style="color:green"><b>Approve user if answer contains</b></span> one of next phrases (comma separated): <input name="tab3_approve_phrases" value="" type="text" style="width:100px"></label>' +
            (isThisNewFbDesign2020() ? "" : "<br>") +
            "<input " +
            (isThisNewFbDesign2020() ? 'style="display:none;" ' : "") +
            'type="checkbox" id="tab3_approve_by_age"><label' +
            (isThisNewFbDesign2020() ? ' style="display:none;"' : "") +
            '><span style="color:green"><b>Approve user if fb account was created in year </b></span> <input name="tab3_approve_age_q" value="2018" type="number" style="width:50px"> or before.</label><br><input type="checkbox" id="tab3_decline_others"><label><span style="color:red"><b>Decline accounts</b></span> that are not ok for approve by our filters.</label></p><div class="fbe-actions fbe-button5"></div>\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<div style="' +
            (isThisNewFbDesign2020() ? "display:none;" : "") +
            '"><hr><p style="margin: 0;text-align: left;">3. If you link your page to the group and you are admin. You can go to your page -> Groups tab -> Invite. And <b>invite page likers</b> to join your group. Open the list and run this feature.<br>Or, open your group to use invite suggested members (if Facebook shows you this list).</p><div class="fbe-actions fbe-button10"></div><div class="fbe-actions fbe-button11"></div></div>\t\t\t\t\t\t\t'),
        (tab4_settings_menu =
            ' <label><span style="color:green"><b>Limit for one run:</b></span> <input name="tab4_limit_per_run" value="490" type="number" style="width:60px">.</label><br><label><input type="checkbox" id="tab4_auto_restart"><span style="color:green"><b>After it stops, reload the page and autostart again after ~</b></span> <b><input name="tab4_auto_restart_minutes" value="120" type="number" style="width:40px"> minutes.</b></label></p>\t\t\t\t\t\t\t<hr><p style="margin: 0;text-align: left;">1. Like all posts in the group or remove them: open "Discussion" section and run the script.<br><input type="checkbox" id="tab4_posts_exclusion"><label><span style="color:green"><b>Ignore posts of next users or by post id</b></span> (comma separated): <input name="tab4_posts_exclusion_text" value="" type="text" style="width:180px"></label><br><input type="checkbox" id="tab4_posts_ignoreByLike"><label><span style="color:green"><b>Ignore posts that have <select name="tab4_posts_ignoreByMoreLess"><option value="more"' +
            ("more" == tab4_posts_ignoreByMoreLess ? ' selected="selected"' : "") +
            '>more</option><option value="less"' +
            ("less" == tab4_posts_ignoreByMoreLess ? ' selected="selected"' : "") +
            '>less</option></select> than</b></span> <input name="tab4_posts_ignoreByLikeQ" value="0" type="number" style="width:40px"> likes.</label><br><span class="red"><b>ATTENTION!</b> In the new Facebook design it may stop earlier due to facebook problems.</span> To fix this, just set the script to remove 10-20 posts per run and then, after it stops, reload the page and autostart in 0.01 minutes. So those 2 settings will fix Facebook problems :)</p><div class="fbe-actions fbe-button6"></div><div class="fbe-actions fbe-button9"></div>\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<hr><p style="margin: 0;text-align: left;">2. We do not recommend to use this, cause you should only add people you know, but since there are buttons, we have this option, remember, Facebook may limit this a lot! Open list of members where you see "Add Friend" buttons and run! Auto-restart doesn\'t work with this feature.</p><div class="fbe-actions fbe-button7"></div>\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<hr><p style="margin: 0;text-align: left;">3. Open MEMBERS section of your group => Blocked or Suspended.</p><div class="fbe-actions fbe-button8"></div>');
    var o = '<span style="color:red"><b>NOT AVAILABLE IN FREE VERSION. CHECK our paid version :)</b></span><br>',
        a = '<span style="color:red"><b>NOT AVAILABLE IN FREE VERSION. CHECK our paid version :)</b></span><br>',
        s = '<br><span style="color:red"><b>NOT AVAILABLE IN FREE VERSION. CHECK our paid version :)</b></span>',
        l = " checked",
        c = "",
        u = '<br><span style="color:red;">(not free)</span>',
        p = '<br><span style="color:red;">(not free)</span>',
        m = '<br><span style="color:red;">(not free)</span>',
        d = "https://www.youtube.com/watch?v=TcrEi0JBeS4&t=23s",
        _ = "https://www.youtube.com/watch?v=TcrEi0JBeS4&t=65s";
    verFree || ((o = ""), (a = ""), (s = ""), (u = ""), (p = ""), (m = "")),
        (2 != verType && 2 != verAlwaysType) ||
            ((a = ""),
            (l = ""),
            (c = " checked"),
            (p = "<br>(FREE)"),
            (_ = "https://www.youtube.com/watch?v=E0ZZMOLzJ6A")),
        (1 != verType && 1 != verAlwaysType) ||
            ((o = ""), (u = "<br>(FREE)"), (d = "https://www.youtube.com/watch?v=NF5TjOEzH1c")),
        verFree &&
            temporaryPro &&
            ((o =
                '<span style="color:red"><b>This option is available ONLY in PAID version, but during the first 3 days you can use it! :)</b></span><br>'),
            (a =
                '<span style="color:red"><b>This option is available ONLY in PAID version, but during the first 3 days you can use it! :)</b></span><br>'),
            (s =
                '<br><span style="color:red"><b>This option is available ONLY in PAID version, but during the first 3 days you can use it! :)</b></span>'),
            (l = " checked"),
            (c = ""),
            (u = '<br><span style="color:red;">(trial)</span>'),
            (p = '<br><span style="color:red;">(trial)</span>'),
            (m = '<br><span style="color:red;">(trial)</span>'),
            2 == verType && ((a = ""), (l = ""), (c = " checked"), (p = "<br>(FREE)")),
            1 == verType && ((o = ""), (u = "<br>(FREE)")));
    var b = "";
    11 == psCurRunType && (b = "<br>If FREE trial is over, you can use only the first option.");
    var f =
            '<span style="color:red;font-weight:bold;">Visit our <a href="https://www.invitelikecomment.com/en/" target="_blank">website</a> to find more scripts for Facebook Pages.</span>' +
            b,
        h =
            '<div class="fbe-intro"><b>Like it? Buy our paid version with no limitation on our side!</b><br>(<a href="https://www.invitelikecomment.com/en/#script3" target="_blank"><b>click here</b></a> to open our website and scroll to SCRIPT #3)</div>';
    2 == verType &&
        (f =
            '<span style="color:red;font-weight:bold;">Visit our <a href="https://www.invitelikecomment.com/en/" target="_blank">website</a> to find more scripts for Facebook Pages.</span>' +
            b),
        0 == verType &&
            ((f =
                '<span style="color:red;font-weight:bold;">Visit our <a href="https://www.invitelikecomment.com/en/" target="_blank">website</a> to find more scripts for Facebook Pages.</span>' +
                b),
            (h = "")),
        verFree &&
            temporaryPro &&
            (f =
                '<span style="color:red;font-weight:bold;">For FREE you can use only the "Send reminders" feature, visit our <a href="https://www.invitelikecomment.com/en/#script3" target="_blank">website</a> to buy the full version or to find more scripts for Facebook Pages.</span><br><span style="color:green;font-weight:bold;">BONUS! During the first 3 days you can use other features as well (trial version)!</span>' +
                b),
        verAlwaysFree &&
            ((f =
                '<span style="color:red;font-weight:bold;">Visit our <a href="https://www.invitelikecomment.com/en/" target="_blank">website</a> to find more scripts for Facebook!</span><br><b><span class="green">You can try ALL of them&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;for FREE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;for 3 days!</span></b>'),
            (h = "")),
        "en" == getCurrentFbLang() ||
            "" == getCurrentFbLang() ||
            getCurrentFbLang().startsWith("en") ||
            (f +=
                "<br><br><span class='red'><b>ATTENTION! We support Facebook in English only. If the script doesn’t work, please switch the language.</b></span>");
    var g =
            '<input id="tab1" type="radio" name="tabs"' +
            l +
            '><label for="tab1" class="nobigger">Send reminders' +
            u +
            '</label><input id="tab2" type="radio" name="tabs"+' +
            c +
            '><label for="tab2">Remove members' +
            p +
            '</label><input id="tab3" type="radio" name="tabs"><label for="tab3">Moderator Tools' +
            m +
            '</label><input id="tab4" type="radio" name="tabs"><label for="tab4">More automation' +
            m +
            "</label>",
        v =
            '<section id="content2"><div class="fbe-intro"><p style="margin-top: 0;text-align: left;">' +
            a +
            '<span style="color:green">1. Go to the MEMBERS section of your group.<br>2. You can also select "Unavailable" or "Invited" tab to see fewer users.<br>3. Run the script to <b>REMOVE member or invitation</b>! See <a href="' +
            _ +
            '" target="_blank"><b>video example here</b></a>. We don\'t remove admins/moderators.</span><br><br>Random pause after each remove click from <select id="p2_1"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="8">8</option><option value="13">13</option><option value="18">18</option><option value="30">30</option><option value="50">50</option><option value="80">80</option><option value="150">150</option><option value="180">180</option></select> to <select id="p2_2"><option value="2.5">2.5</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="7">7</option><option value="8">8</option><option value="10">10</option><option value="15">15</option><option value="22">22</option><option value="35">35</option><option value="55">55</option><option value="75">75</option><option value="90">90</option><option value="150">150</option><option value="180">180</option></select> seconds.' +
            tab2_settings_menu +
            '</p><div class="red-title"></div>' +
            h +
            '<div class="fbe-actions fbe-button2"></div><div class="fbe-intro imgdisp"><a href="#" id="toggleImgSelect2">(<span style="color:red">Where does the script click?</span> Click here to see example)<img id="img-select2" src="' +
            api.runtime.getURL("screen_help2.jpg") +
            '"></a></div></div></section>',
        y =
            '<section id="content3"><div class="fbe-intro"><p style="margin-top: 0;text-align: left;">Automation for "MODERATE GROUP" section. See <a href="https://www.youtube.com/watch?v=TcrEi0JBeS4&t=105s" target="_blank"><b>video example here</b></a>.' +
            s +
            '<br><br>Random pause after each click from <select id="p3_1"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="8">8</option><option value="13">13</option><option value="18">18</option><option value="30">30</option><option value="50">50</option><option value="80">80</option><option value="150">150</option><option value="180">180</option></select> to <select id="p3_2"><option value="2.5">2.5</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="7">7</option><option value="8">8</option><option value="10">10</option><option value="15">15</option><option value="22">22</option><option value="35">35</option><option value="55">55</option><option value="75">75</option><option value="90">90</option><option value="150">150</option><option value="180">180</option></select> seconds.' +
            tab3_settings_menu +
            '</div><hr><p style="margin-top: 0;text-align: left;">More automation may be added in the future.</p></section>',
        x =
            '<section id="content4"><div class="fbe-intro"><p style="margin-top: 0;text-align: left;">Here we have some more automation. See <a href="https://www.youtube.com/watch?v=TcrEi0JBeS4&t=162s" target="_blank"><b>video example here</b></a>.' +
            s +
            '<br><br>Random pause after each click from <select id="p4_1"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="8">8</option><option value="13">13</option><option value="18">18</option><option value="30">30</option><option value="50">50</option><option value="80">80</option><option value="150">150</option><option value="180">180</option></select> to <select id="p4_2"><option value="2.5">2.5</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="7">7</option><option value="8">8</option><option value="10">10</option><option value="15">15</option><option value="22">22</option><option value="35">35</option><option value="55">55</option><option value="75">75</option><option value="90">90</option><option value="150">150</option><option value="180">180</option></select> seconds.' +
            tab4_settings_menu +
            '</div><hr><p style="margin-top: 0;text-align: left;">More automation may be added in the future.</p></section>\t',
        w = "";
    1 == verAlwaysType &&
        (g =
            '<input id="tab1" type="radio" name="tabs"' +
            l +
            '><label for="tab1" class="nobigger">Send reminders' +
            u +
            '</label><input style="display:none;" id="tab2" type="radio" name="tabs"+' +
            c +
            '><label style="display:none;" for="tab2">Remove members' +
            p +
            '</label><input style="display:none;" id="tab3" type="radio" name="tabs"><label style="display:none;" for="tab3">Moderator Tools' +
            m +
            '</label><input style="display:none;" id="tab4" type="radio" name="tabs"><label style="display:none;" for="tab4">More automation' +
            m +
            '</label><input id="tab5" type="radio" name="tabs"><label for="tab5">Check our paid scripts<br>(<span class="green">try for FREE</span>)</label>'),
        2 == verAlwaysType &&
            (g =
                '<input style="display:none;" id="tab1" type="radio" name="tabs"' +
                l +
                '><label style="display:none;" for="tab1" class="nobigger">Send reminders' +
                u +
                '</label><input id="tab2" type="radio" name="tabs"+' +
                c +
                '><label for="tab2" class="nr1">Remove members' +
                p +
                '</label><input style="display:none;" id="tab3" type="radio" name="tabs"><label style="display:none;" for="tab3">Moderator Tools' +
                m +
                '</label><input style="display:none;" id="tab4" type="radio" name="tabs"><label style="display:none;" for="tab4">More automation' +
                m +
                '</label><input id="tab5" type="radio" name="tabs"><label for="tab5">Check our paid scripts<br>(<span class="green">try for FREE</span>)</label>'),
        0 != verAlwaysType &&
            (w =
                '<section id="content5"><div class="fbe-intro"><p style="margin-top: 0;text-align: left;"><b>Do you want more automations for your groups or pages?</b> CHECK OUR WEBSITE <a href="https://www.invitelikecomment.com/en/" target="_blank"><b>www.invitelikecomment.com</b></a>.<br><b>We have MANY different scripts for you. <span class="red">You can try ALL of them for FREE for 3 days!</span> :)</b><hr><p style="margin: 0;text-align: left;"><span style="color:red;font-weight:bold;">We have next popular projects:</span><br><b>1. Invite post likers to like your page:</b> scipt will scan ALL your posts automatically and also can scan shared posts, like them and comment.<br><br><b>2. Process ALL comments on your page:</b> like them, reply and send Personal Message (if comment was posted during last 7 days).<br><br><b>3. Script for groups</b> with many different automations!</p></section>\t'),
        t.setAttribute("id", "fbe-container"),
        $(window).scrollTop(0);
    var k = '<div class="licDiv" style="display:none;"></div>';
    verAlwaysFree && (k = "");
    function T() {
        return (
            $("#tab2_removeBanMember").prop("checked") ||
            $("#tab2_removePostPreapproval").prop("checked") ||
            $("#tab2_removeInviteMember").prop("checked")
        );
    }
    function N() {
        $(".MainRemOptions").prop("disabled", !0).css("opacity", "0.5");
    }
    (t.innerHTML =
        '<link rel="stylesheet" type="text/css" href="' +
        api.runtime.getURL("content.css") +
        '" charset="utf-8"><div class="fbt"' +
        ($(window).height(), ' style="position:absolute!important;"><div class="fbe-header nrv') +
        verType +
        '"><h3>' +
        api.runtime.getManifest().name +
        " (version: " +
        api.runtime.getManifest().version +
        ')</h3><div id="fbe-close-container"></div></div>                                                                                                      <div class="fbe-content"><div class="warning-notification" style="display:none;"></div>' +
        k +
        '<div class="btn-back"></div>\t\t\t\t\t\t\t\t\t\t \t\t\t\t\t\t<div class="profile-choose" style="text-align:center;">' +
        f +
        '</div>\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<div class="red-title"></div><main>\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t' +
        g +
        '\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t<section id="content1"><div class="fbe-intro"><p style="margin-top: 0;text-align: left;">' +
        o +
        '<span style="color:green">1. Go to the MEMBERS section of your group.<br>2. Choose "Invited" tab to see the list of users who were invited to your group but didn\'t accept the invitation.<br>3. Run the script to remind them! See <a href="' +
        d +
        '" target="_blank"><b>video example here</b></a>.</span><br><br>Random pause after each reminder click from <select id="p1_1"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="8">8</option><option value="13">13</option><option value="18">18</option><option value="30">30</option><option value="50">50</option><option value="80">80</option><option value="150">150</option><option value="180">180</option></select> to <select id="p1_2"><option value="2.5">2.5</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="7">7</option><option value="8">8</option><option value="10">10</option><option value="15">15</option><option value="22">22</option><option value="35">35</option><option value="55">55</option><option value="75">75</option><option value="90">90</option><option value="150">150</option><option value="180">180</option></select> seconds.<br><input type="checkbox" id="tab1_skip_from_top"><label><span style="color:green"><b>Scan from the top of the list, but skip first</b></span> <b><input name="tab1_skip_from_top_nr" value="0" type="number" style="width:40px"> users (too early to remind them).</b></label><br><input type="checkbox" id="tab1_scroll_page"><label><span style="color:green">Scroll page</span> <input name="tab1_scroll_page_nr" value="30" type="number" style="width:40px"> times and start to send reminders from the bottom of the list and go up (<b>PC may lag, too many buttons</b>).</label><br><label><span style="color:green"><b>Send max</b></span> <input name="tab1_reminders_limit_per_run" value="490" type="number" style="width:60px"> reminders per run.</label>                               <br><label><span style="color:green"><b>We send the reminder and save the user to the ignore list for the next </b></span> <input name="tab1_reminder_ignore_days" value="30" type="number" style="width:40px"> days. We use this to process the list faster on the next run.</label><br><br><span style="color:red"><b>Do you want to invite from your page to group? Our inviter can help you select users from the list, <a href="https://www.invitelikecomment.com/en/#script1" target="_blank">try it for free (see script #1)</a>!</b></span></p><div class="red-title"></div>' +
        h +
        '<div class="fbe-actions fbe-button1"></div><div class="fbe-intro imgdisp"><a href="#" id="toggleImgSelect">(<span style="color:red">Where does the script click?</span> Click here to see example)<img id="img-select" src="' +
        api.runtime.getURL("screen_help.jpg") +
        '"></a></div></div></section>\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t' +
        v +
        "\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t" +
        y +
        "\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t" +
        x +
        w +
        '\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t</main><a href="#" id="reset_to_def" style="float:left;">Reset default settings.</a><a href="#" id="move_menu" style="float:right;margin:0 10px;"><= Move this menu to the left</a></div>'),
        e.appendChild(t),
        (popupInfo = t),
        setSettingsToUI(),
        $("#img-select").length > 0 &&
            $("#toggleImgSelect").click(function (e) {
                e.preventDefault();
                var t = $("#img-select");
                "block" === t.css("display") ? t.css("display", "none") : t.css("display", "block");
            }),
        $("#tab2_removeBanMember, #tab2_removePostPreapproval, #tab2_removeInviteMember").change(function () {
            $("#tab2_removeBanMember, #tab2_removePostPreapproval, #tab2_removeInviteMember")
                .not(this)
                .prop("checked", !1),
                T() ? N() : $(".MainRemOptions").prop("disabled", !1).css("opacity", "1");
        }),
        T() && N(),
        $("#tab1_skip_from_top").click(function () {
            document.getElementById("tab1_skip_from_top").checked &&
                document.getElementById("tab1_scroll_page").checked &&
                (document.getElementById("tab1_scroll_page").checked = !1);
        }),
        $("#tab1_scroll_page").change(function () {
            document.getElementById("tab1_scroll_page").checked &&
                document.getElementById("tab1_skip_from_top").checked &&
                (document.getElementById("tab1_skip_from_top").checked = !1);
        }),
        $("#toggleImgSelect2").length > 0 &&
            $("#toggleImgSelect2").click(function (e) {
                e.preventDefault();
                var t = $("#img-select2");
                "block" === t.css("display") ? t.css("display", "none") : t.css("display", "block");
            }),
        psupdateFrameWithNewLicenseInfo(!1);
    var S = $('<div class="fbe-btn-close" id="fbe-close"></div>').click(destroyPopupInfo);
    jQuery("#fbe-close-container").html(S);
    var E = "";
    (E = 2 != verType || temporaryPro ? "" : " fbe-disabled"),
        (S = $(
            '<div class="fbe-btn' + E + '" id="fbe-ready"><span class="fbe-btn-text">Send reminders</span></div>'
        ).click(runScript1)),
        jQuery(".fbe-button1").html(S),
        (E = 1 != verType || temporaryPro ? "" : " fbe-disabled"),
        (S = $(
            '<div class="fbe-btn' + E + '" id="fbe-ready"><span class="fbe-btn-text">REMOVE members</span></div>'
        ).click(runScript2)),
        jQuery(".fbe-button2").html(S),
        (E = verFree && !temporaryPro ? " fbe-disabled" : ""),
        (S = $(
            '<div class="fbe-btn' + E + '" id="fbe-ready"><span class="fbe-btn-text">Approve/Keep posts</span></div>'
        ).click(runScript3)),
        jQuery(".fbe-button3").html(S),
        (S = $(
            '<div class="fbe-btn' + E + '" id="fbe-ready"><span class="fbe-btn-text">Decline/Delete posts</span></div>'
        ).click(runScript4)),
        jQuery(".fbe-button4").html(S),
        (S = $(
            '<div class="fbe-btn' +
                E +
                '" id="fbe-ready"><span class="fbe-btn-text">Approve/Decline members</span></div>'
        ).click(runScript5)),
        jQuery(".fbe-button5").html(S),
        (S = $(
            '<div class="fbe-btn' + E + '" id="fbe-ready"><span class="fbe-btn-text">Like all posts</span></div>'
        ).click(runScript6)),
        jQuery(".fbe-button6").html(S),
        (S = $(
            '<div class="fbe-btn' +
                E +
                '" id="fbe-ready"><span class="fbe-btn-text">Click < Add Friend > buttons</span></div>'
        ).click(runScript7)),
        jQuery(".fbe-button7").html(S),
        (S = $(
            '<div class="fbe-btn' +
                E +
                '" id="fbe-ready"><span class="fbe-btn-text">Unblock or Unsuspend members</span></div>'
        ).click(runScript8)),
        jQuery(".fbe-button8").html(S),
        (S = $(
            '<div class="fbe-btn' + E + '" id="fbe-ready"><span class="fbe-btn-text">Delete all posts</span></div>'
        ).click(runScript9)),
        jQuery(".fbe-button9").html(S),
        (S = $(
            '<div class="fbe-btn' + E + '" id="fbe-ready"><span class="fbe-btn-text">Invite page likers</span></div>'
        ).click(runScript10)),
        jQuery(".fbe-button10").html(S),
        (S = $(
            '<div class="fbe-btn' +
                E +
                '" id="fbe-ready"><span class="fbe-btn-text">Invite suggested members</span></div>'
        ).click(runScript11)),
        jQuery(".fbe-button11").html(S),
        $("#tab2_deleteActivity,#tab2_block_member").on("click", alertWorksInEnglishOnly),
        $("#tab2_deleteActivity,#tab2_block_member_future_account").on("click", alertWorksInEnglishOnly),
        $("#tab2_deleteActivity,#tab2_block_member_ALL_groups").on("click", alertWorksInEnglishOnly),
        $("#reset_to_def").on("click", reset_def_settings),
        $("#move_menu").on("click", move_menu),
        window.location.href.indexOf("/pg/") > 0 && window.location.href.indexOf("/groups/") > 0 && move_menu();
}
function setSettingsToUI() {
    (document.getElementById("p1_1").value = p1_1),
        (document.getElementById("p1_2").value = p1_2),
        (document.getElementById("p2_1").value = p2_1),
        (document.getElementById("p2_2").value = p2_2),
        (document.getElementById("p3_1").value = p3_1),
        (document.getElementById("p3_2").value = p3_2),
        (document.getElementById("p4_1").value = p4_1),
        (document.getElementById("p4_2").value = p4_2),
        (document.getElementById("tab1_scroll_page").checked = tab1_scroll_page),
        (document.getElementsByName("tab1_scroll_page_nr")[0].value = tab1_scroll_page_nr),
        (document.getElementById("tab1_skip_from_top").checked = tab1_skip_from_top),
        (document.getElementsByName("tab1_skip_from_top_nr")[0].value = tab1_skip_from_top_nr),
        (document.getElementsByName("tab1_reminders_limit_per_run")[0].value = tab1_reminders_limit_per_run),
        (document.getElementsByName("tab1_reminder_ignore_days")[0].value = tab1_reminder_ignore_days),
        isThisNewFbDesign2020() &&
            ((document.getElementById("tab2_removePostPreapproval").checked = tab2_removePostPreapproval),
            (document.getElementById("tab2_removeBanMember").checked = tab2_removeBanMember),
            (document.getElementById("tab2_removeInviteMember").checked = tab2_removeInviteMember)),
        isThisNewFbDesign2020() &&
            ((document.getElementById("tab2_deleteActivity").checked = tab2_deleteActivity),
            (document.getElementById("tab2_block_member").checked = tab2_block_member),
            (document.getElementById("tab2_block_member_future_account").checked = tab2_block_member_future_account),
            (document.getElementById("tab2_block_member_ALL_groups").checked = tab2_block_member_ALL_groups)),
        (document.getElementsByName("tab2_remove_limit_per_run")[0].value = tab2_remove_limit_per_run),
        (document.getElementById("tab2_auto_restart").checked = tab2_auto_restart),
        (document.getElementsByName("tab2_auto_restart_minutes")[0].value = tab2_auto_restart_minutes),
        (document.getElementById("tab2_remove_exclusion").checked = tab2_remove_exclusion),
        (document.getElementsByName("tab2_remove_exclusion_text")[0].value = tab2_remove_exclusion_text),
        (document.getElementsByName("tab2_remove_inclusion_invitedMember")[0].value =
            tab2_remove_inclusion_invitedMember),
        (document.getElementById("tab2_remove_by_list_only").checked = tab2_remove_by_list_only),
        (document.getElementsByName("tab2_remove_by_list_only_text")[0].value = tab2_remove_by_list_only_text),
        (document.getElementById("tab3_auto_restart").checked = tab3_auto_restart),
        (document.getElementsByName("tab3_auto_restart_minutes")[0].value = tab3_auto_restart_minutes),
        (document.getElementsByName("tab3_limit_per_run")[0].value = tab3_limit_per_run),
        (document.getElementsByName("tab3_approve_phrases")[0].value = tab3_approve_phrases),
        (document.getElementById("tab3_approve_by_text").checked = tab3_approve_by_text),
        (document.getElementById("tab3_approve_by_age").checked = tab3_approve_by_age),
        (document.getElementById("tab3_decline_others").checked = tab3_decline_others),
        (document.getElementsByName("tab3_approve_age_q")[0].value = tab3_approve_age_q),
        (document.getElementById("tab3_elab_posts_1").checked = tab3_elab_posts_1),
        (document.getElementById("tab3_elab_posts_2").checked = tab3_elab_posts_2),
        (document.getElementById("tab3_elab_posts_3").checked = tab3_elab_posts_3),
        (document.getElementById("tab3_elab_posts_4").checked = tab3_elab_posts_4),
        (document.getElementById("tab3_elab_posts_5").checked = tab3_elab_posts_5),
        (document.getElementsByName("tab3_approve_posts_phrase_1")[0].value = tab3_approve_posts_phrase_1),
        (document.getElementsByName("tab3_approve_posts_phrase_2")[0].value = tab3_approve_posts_phrase_2),
        (document.getElementById("tab3_elab_posts_more_reports").checked = tab3_elab_posts_more_reports),
        (document.getElementById("tab3_elab_posts_block_member_rep").checked = tab3_elab_posts_block_member_rep),
        (document.getElementById("tab3_elab_posts_viceversaApproveDecline").checked =
            tab3_elab_posts_viceversaApproveDecline),
        (document.getElementById("tab4_auto_restart").checked = tab4_auto_restart),
        (document.getElementsByName("tab4_auto_restart_minutes")[0].value = tab4_auto_restart_minutes),
        (document.getElementsByName("tab4_limit_per_run")[0].value = tab4_limit_per_run),
        (document.getElementById("tab4_posts_exclusion").checked = tab4_posts_exclusion),
        (document.getElementsByName("tab4_posts_exclusion_text")[0].value = tab4_posts_exclusion_text),
        (document.getElementById("tab4_posts_ignoreByLike").checked = tab4_posts_ignoreByLike),
        (document.getElementsByName("tab4_posts_ignoreByLikeQ")[0].value = tab4_posts_ignoreByLikeQ),
        (document.getElementsByName("tab4_posts_ignoreByMoreLess")[0].value = tab4_posts_ignoreByMoreLess);
}
function alertWorksInEnglishOnly() {
    getElem("html").length > 0 && getElem("html").attr("lang")
        ? "en" != getElem("html").attr("lang") &&
          alert(
              "Delete Activity and Block Member options are not supported in your language yet, just send us an email or use Facebook in English :)"
          )
        : alert(
              "Delete Activity and Block Member options work in English Facebook at the moment, contact us to add your language :)"
          );
}
function reset_def_settings() {
    confirm("Do you want to reset settings to default parameters?") &&
        (read_def_values(), chromeSaveLocalSettings(), setSettingsToUI());
}
function move_menu() {
    "right" == menu_position
        ? ($(".fbt").css({ right: "initial", left: "20px" }),
          (menu_position = "left"),
          $("#move_menu").text("Move this menu to the right =>"))
        : "left" == menu_position &&
          ($(".fbt").css({ left: "initial", right: "20px" }),
          (menu_position = "right"),
          $("#move_menu").text("<= Move this menu to the left"));
}
function updatePopup(e) {
    if (
        ((counter1 > 100 || counter2 > 100 || counter3 > 100 || counter4 > 100 || counter5 > 100 || counter6 > 100) &&
            (RamMessageInfo =
                '<br><span style="font-size:0.7em!important;"><span style="color:red"><b>Tip for RAM usage:</b></span> Facebook can use a lot of RAM. If you see an "Aw, Snap!" error, it usually means low memory. In that case, set the script to stop after 200/500/1000 requests and set to restart automatically after 1 minute - this will reload the page and clear the RAM.</span>'),
        (local_string1 = ""),
        1 == e &&
            ((local_string1 =
                "Reminders sent: " +
                counter1 +
                ". Page scrolled down: " +
                counter2 +
                ". Users we scanned: " +
                counter3 +
                "."),
            counter4 > 0 && (local_string1 = local_string1 + " Users we skipped: " + counter4 + "."),
            (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo)),
        2 == e &&
            ((local_string1 = "Members removed: " + counter1 + "."),
            tab2_removePostPreapproval && (local_string1 = "Members Post Preapproval removed: " + counter1 + "."),
            tab2_removeBanMember && (local_string1 = "Members Banned from group: " + counter1 + "."),
            tab2_removeInviteMember && (local_string1 = "Members Invite removed: " + counter1 + "."),
            (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo)),
        3 == e)
    ) {
        approvePosts
            ? (local_string1 = "Approve/Keep posts.")
            : declinePosts && (local_string1 = "Decline/Delete posts.");
        for (var t = !0, r = !0, i = 0; i < enableFeaturesNames.length; i++)
            enableFeaturesNames[i] &&
                (0 == i || local_string1.endsWith(",") || (local_string1 += ","),
                !t ||
                    ("queue=pending" != enableFeaturesNames[i] &&
                        "pending_posts" != enableFeaturesNames[i] &&
                        "pending_posts2" != enableFeaturesNames[i] &&
                        "pending_posts3" != enableFeaturesNames[i]) ||
                    ((t = !1), (local_string1 = local_string1 + " Pending Posts: " + counter1)),
                ("queue=reported" != enableFeaturesNames[i] && "member_reported_content" != enableFeaturesNames[i]) ||
                    (local_string1 = local_string1 + " Member-Reported: " + counter2),
                ("queue=flagged" != enableFeaturesNames[i] && "flagged" != enableFeaturesNames[i]) ||
                    (local_string1 = local_string1 + " Auto-Flagged: " + counter3),
                !r ||
                    ("queue=alerted" != enableFeaturesNames[i] &&
                        "alerted" != enableFeaturesNames[i] &&
                        "alerted2" != enableFeaturesNames[i]) ||
                    ((r = !1), (local_string1 = local_string1 + " Keyword Alerts: " + counter4)),
                ("queue=potSpam" != enableFeaturesNames[i] && "potSpam" != enableFeaturesNames[i]) ||
                    (local_string1 = local_string1 + " Potential spam: " + counter6));
        local_string1.endsWith(",") ? (local_string1 = local_string1.slice(0, -1) + ".") : (local_string1 += "."),
            (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo);
    }
    5 == e &&
        ((local_string1 = tab3_decline_others
            ? "Members approved: " + counter1 + ". Members declined: " + counter2 + "."
            : "Members approved: " + counter1 + ". Members skipped: " + counter2 + "."),
        (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo)),
        6 == e &&
            ((local_string1 = "Posts liked: " + counter1 + "."),
            (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo)),
        7 == e &&
            ((local_string1 = "Friend requests sent: " + counter1 + "."),
            (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo)),
        8 == e &&
            ((local_string1 = "Members unblocked: " + counter1 + "."),
            (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo)),
        9 == e &&
            ((local_string1 = "Posts removed: " + counter1 + "."),
            (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo)),
        10 == e &&
            ((local_string1 = "Users selected: " + counter1 + "."),
            (document.getElementById("popup-information").innerHTML = local_string1 + RamMessageInfo)),
        11 == e &&
            ((local_string1 = "Suggested members invited: " + counter1 + "."),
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
            "' charset='utf-8'> <span id=\"popup-information\">Script is started.</span><br>" +
            t +
            '<div id="fbe-stopit" class="btn-div"></div>'),
        i.appendChild(n),
        (popup = n);
    var o = $('<div class="fbe-btn fbe-btn2"><span class="fbe-btn-text">STOP IT</span></div>').click(stopScript);
    if ((jQuery("#fbe-stopit").html(o), 0 == getElem("#invite-shared-elem-comment").length)) {
        var a = document.createElement("div");
        a.setAttribute("id", "invite-shared-elem-comment"), a.setAttribute("style", "display:none;"), i.appendChild(a);
    }
    elementUpdCommentText = document.getElementById("invite-shared-elem-comment");
}
function saveQuickVars() {
    if (
        (document.location.href.indexOf("//m.facebook.com") > -1 &&
            alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!"),
        document.getElementById("p1_1"))
    ) {
        if (
            ((p1_1 = Number(document.getElementById("p1_1").value)),
            (p1_2 = Number(document.getElementById("p1_2").value)),
            p1_1 > p1_2)
        ) {
            var e = p1_1;
            (p1_1 = p1_2), (p1_2 = e);
        }
        if (
            ((p2_1 = Number(document.getElementById("p2_1").value)),
            (p2_2 = Number(document.getElementById("p2_2").value)),
            p2_1 > p2_2)
        ) {
            e = p2_1;
            (p2_1 = p2_2), (p2_2 = e);
        }
        if (
            ((p3_1 = Number(document.getElementById("p3_1").value)),
            (p3_2 = Number(document.getElementById("p3_2").value)),
            p3_1 > p3_2)
        ) {
            e = p3_1;
            (p3_1 = p3_2), (p3_2 = e);
        }
        if (
            ((p4_1 = Number(document.getElementById("p4_1").value)),
            (p4_2 = Number(document.getElementById("p4_2").value)),
            p4_1 > p4_2)
        ) {
            e = p4_1;
            (p4_1 = p4_2), (p4_2 = e);
        }
        (tab1_scroll_page = document.getElementById("tab1_scroll_page").checked),
            (tab1_skip_from_top = document.getElementById("tab1_skip_from_top").checked),
            (tab1_scroll_page_nr = document.getElementsByName("tab1_scroll_page_nr")[0].value),
            (tab1_skip_from_top_nr = document.getElementsByName("tab1_skip_from_top_nr")[0].value),
            (tab1_reminders_limit_per_run = document.getElementsByName("tab1_reminders_limit_per_run")[0].value),
            (tab1_reminder_ignore_days = document.getElementsByName("tab1_reminder_ignore_days")[0].value),
            isThisNewFbDesign2020() &&
                ((tab2_removePostPreapproval = document.getElementById("tab2_removePostPreapproval").checked),
                (tab2_removeBanMember = document.getElementById("tab2_removeBanMember").checked),
                (tab2_removeInviteMember = document.getElementById("tab2_removeInviteMember").checked)),
            isThisNewFbDesign2020() &&
                ((tab2_deleteActivity = document.getElementById("tab2_deleteActivity").checked),
                (tab2_block_member = document.getElementById("tab2_block_member").checked),
                (tab2_block_member_future_account = document.getElementById(
                    "tab2_block_member_future_account"
                ).checked),
                (tab2_block_member_ALL_groups = document.getElementById("tab2_block_member_ALL_groups").checked)),
            (tab2_remove_limit_per_run = document.getElementsByName("tab2_remove_limit_per_run")[0].value),
            (tab2_auto_restart = document.getElementById("tab2_auto_restart").checked),
            (tab2_auto_restart_minutes = document.getElementsByName("tab2_auto_restart_minutes")[0].value),
            (tab2_remove_exclusion = document.getElementById("tab2_remove_exclusion").checked),
            (tab2_remove_exclusion_text = document.getElementsByName("tab2_remove_exclusion_text")[0].value).length > 1
                ? (tab2_remove_exclusion_textArr = tab2_remove_exclusion_text.split(",").map(function (e) {
                      return e.trim();
                  }))
                : (tab2_remove_inclusion_invitedMemberArr.length = 0),
            (tab2_remove_inclusion_invitedMember = document.getElementsByName("tab2_remove_inclusion_invitedMember")[0]
                .value).length > 1
                ? (tab2_remove_inclusion_invitedMemberArr = tab2_remove_inclusion_invitedMember
                      .split(",")
                      .map(function (e) {
                          return e.trim();
                      }))
                : (tab2_remove_inclusion_invitedMemberArr.length = 0),
            (tab2_remove_by_list_only = document.getElementById("tab2_remove_by_list_only").checked),
            (tab2_remove_by_list_only_text = document.getElementsByName("tab2_remove_by_list_only_text")[0].value)
                .length > 1
                ? (tab2_remove_by_list_only_textArr = tab2_remove_by_list_only_text.split(",").map(function (e) {
                      return e.trim();
                  }))
                : (tab2_remove_by_list_only_textArr.length = 0),
            (tab3_auto_restart = document.getElementById("tab3_auto_restart").checked),
            (tab3_limit_per_run = document.getElementsByName("tab3_limit_per_run")[0].value),
            (tab3_auto_restart_minutes = document.getElementsByName("tab3_auto_restart_minutes")[0].value),
            (tab3_approve_phrases = document.getElementsByName("tab3_approve_phrases")[0].value).length > 1
                ? (tab3_approve_phrasesArr = tab3_approve_phrases.split(",").map(function (e) {
                      return e.trim();
                  }))
                : (tab3_approve_phrasesArr.length = 0),
            (tab3_approve_age_q = document.getElementsByName("tab3_approve_age_q")[0].value),
            (tab3_approve_by_text = document.getElementById("tab3_approve_by_text").checked),
            (tab3_approve_by_age = document.getElementById("tab3_approve_by_age").checked),
            (tab3_decline_others = document.getElementById("tab3_decline_others").checked),
            (tab3_elab_posts_1 = document.getElementById("tab3_elab_posts_1").checked),
            (tab3_elab_posts_2 = document.getElementById("tab3_elab_posts_2").checked),
            (tab3_elab_posts_3 = document.getElementById("tab3_elab_posts_3").checked),
            (tab3_elab_posts_4 = document.getElementById("tab3_elab_posts_4").checked),
            (tab3_elab_posts_5 = document.getElementById("tab3_elab_posts_5").checked),
            (tab3_approve_posts_phrase_1 = document.getElementsByName("tab3_approve_posts_phrase_1")[0].value).length >
            1
                ? ((tab3_approve_posts_phrase_1Arr.length = 0),
                  (tab3_approve_posts_phrase_1Arr = tab3_approve_posts_phrase_1.split(",").map(function (e) {
                      return e.trim();
                  })))
                : (tab3_approve_posts_phrase_1Arr.length = 0),
            (tab3_approve_posts_phrase_2 = document.getElementsByName("tab3_approve_posts_phrase_2")[0].value).length >
            1
                ? ((tab3_approve_posts_phrase_2Arr.length = 0),
                  (tab3_approve_posts_phrase_2Arr = tab3_approve_posts_phrase_2.split(",").map(function (e) {
                      return e.trim();
                  })))
                : (tab3_approve_posts_phrase_2Arr.length = 0),
            (tab3_elab_posts_more_reports = document.getElementById("tab3_elab_posts_more_reports").checked),
            (tab3_elab_posts_block_member_rep = document.getElementById("tab3_elab_posts_block_member_rep").checked),
            (tab3_elab_posts_viceversaApproveDecline = document.getElementById(
                "tab3_elab_posts_viceversaApproveDecline"
            ).checked),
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
        (local_string6 = "");
}
function chromeSaveLocalSettings() {
    api.storage.sync.set(
        {
            p1_1: p1_1,
            p1_2: p1_2,
            p2_1: p2_1,
            p2_2: p2_2,
            p3_1: p3_1,
            p3_2: p3_2,
            p4_1: p4_1,
            p4_2: p4_2,
            tab1_scroll_page: tab1_scroll_page,
            tab1_scroll_page_nr: tab1_scroll_page_nr,
            tab1_skip_from_top: tab1_skip_from_top,
            tab1_skip_from_top_nr: tab1_skip_from_top_nr,
            tab1_reminders_limit_per_run: tab1_reminders_limit_per_run,
            tab1_reminder_ignore_days: tab1_reminder_ignore_days,
            tab2_skip_remove_pages: tab2_skip_remove_pages,
            tab2_removePostPreapproval: tab2_removePostPreapproval,
            tab2_removeBanMember: tab2_removeBanMember,
            tab2_removeInviteMember: tab2_removeInviteMember,
            tab2_deleteActivity: tab2_deleteActivity,
            tab2_block_member: tab2_block_member,
            tab2_block_member_future_account: tab2_block_member_future_account,
            tab2_block_member_ALL_groups: tab2_block_member_ALL_groups,
            tab2_remove_limit_per_run: tab2_remove_limit_per_run,
            tab2_auto_restart: tab2_auto_restart,
            tab2_auto_restart_minutes: tab2_auto_restart_minutes,
            tab2_remove_exclusion: tab2_remove_exclusion,
            tab2_remove_exclusion_text: tab2_remove_exclusion_text,
            tab2_remove_inclusion_invitedMember: tab2_remove_inclusion_invitedMember,
            tab3_auto_restart: tab3_auto_restart,
            tab3_auto_restart_minutes: tab3_auto_restart_minutes,
            tab3_limit_per_run: tab3_limit_per_run,
            tab3_approve_phrases: tab3_approve_phrases,
            tab3_approve_by_text: tab3_approve_by_text,
            tab3_approve_by_age: tab3_approve_by_age,
            tab3_approve_age_q: tab3_approve_age_q,
            tab3_decline_others: tab3_decline_others,
            tab3_elab_posts_1: tab3_elab_posts_1,
            tab3_elab_posts_2: tab3_elab_posts_2,
            tab3_elab_posts_3: tab3_elab_posts_3,
            tab3_elab_posts_4: tab3_elab_posts_4,
            tab3_elab_posts_5: tab3_elab_posts_5,
            tab3_approve_posts_phrase_1: tab3_approve_posts_phrase_1,
            tab3_approve_posts_phrase_2: tab3_approve_posts_phrase_2,
            tab3_elab_posts_more_reports: tab3_elab_posts_more_reports,
            tab3_elab_posts_block_member_rep: tab3_elab_posts_block_member_rep,
            tab3_elab_posts_viceversaApproveDecline: tab3_elab_posts_viceversaApproveDecline,
            tab4_auto_restart: tab4_auto_restart,
            tab4_auto_restart_minutes: tab4_auto_restart_minutes,
            tab4_limit_per_run: tab4_limit_per_run,
            tab4_posts_exclusion: tab4_posts_exclusion,
            tab4_posts_exclusion_text: tab4_posts_exclusion_text,
            tab4_posts_ignoreByLike: tab4_posts_ignoreByLike,
            tab4_posts_ignoreByLikeQ: tab4_posts_ignoreByLikeQ,
            tab4_posts_ignoreByMoreLess: tab4_posts_ignoreByMoreLess,
        },
        function () {
            api.storage.local.set(
                {
                    tab2_remove_by_list_only: tab2_remove_by_list_only,
                    tab2_remove_by_list_only_text: tab2_remove_by_list_only_text,
                },
                function () {}
            );
        }
    );
}
function runScript1() {
    document.location.href.indexOf("//m.facebook.com") > -1
        ? alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!")
        : 2 != verType || temporaryPro
          ? document.location.href.indexOf("/groups/") > -1
              ? (saveQuickVars(), destroyPopupInfo(), createPopup(), (scriptIsRunning = 1), runScript12())
              : alert(
                    "This script works in groups only! Open your group, go to members sections and open the list 'Invited'."
                )
          : alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)");
}
function runScript12() {
    1 == scriptIsRunning &&
        (getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]').filter(
            ':not([role="listitem"].x1n2onr6)'
        ).length > 0 ||
        getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
            if (
                $(this)
                    .find("div,i")
                    .filter(function () {
                        return (
                            startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                            startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                        );
                    }).length > 0 ||
                $(this).find('.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1')
                    .length > 0
            ) {
                var e = !0;
                return (
                    $(this)
                        .find("span")
                        .each(function () {
                            $(this) &&
                                (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                    startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                (e = !1);
                        }),
                    e
                );
            }
            return !1;
        }).length > 0
            ? tab1_scroll_page && tab1_scroll_page_nr > 0
                ? scrollToBottom(0)
                : tab1_start_process()
            : stopScript(
                  "I don't see a list of people to send reminders on this page. CHECK that you run it in the correct place OR maybe Facebook made any change to this page. Please, printscreen this page and send me email: " +
                      _email
              ));
}
function scrollToBottom(e) {
    1 == scriptIsRunning &&
        ((local_counter1 ==
            getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]').filter(
                ':not([role="listitem"].x1n2onr6)'
            ).length &&
            local_counter2 > 3) ||
        e >= tab1_scroll_page_nr ||
        (local_counter1 ==
            getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                if (
                    $(this)
                        .find("div,i")
                        .filter(function () {
                            return (
                                startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                                startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                            );
                        }).length > 0 ||
                    $(this).find('.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1')
                        .length > 0
                ) {
                    var e = !0;
                    return (
                        $(this)
                            .find("span")
                            .each(function () {
                                $(this) &&
                                    (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                        startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                    (e = !1);
                            }),
                        e
                    );
                }
                return !1;
            }).length &&
            local_counter2 > 3) ||
        e >= tab1_scroll_page_nr
            ? tab1_start_process()
            : (local_counter1 ==
                  getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]').filter(
                      ':not([role="listitem"].x1n2onr6)'
                  ).length ||
              local_counter1 ==
                  getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                      if (
                          $(this)
                              .find("div,i")
                              .filter(function () {
                                  return (
                                      startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                                      startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                                  );
                              }).length > 0 ||
                          $(this).find(
                              '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                          ).length > 0
                      ) {
                          var e = !0;
                          return (
                              $(this)
                                  .find("span")
                                  .each(function () {
                                      $(this) &&
                                          (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                              startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                          (e = !1);
                                  }),
                              e
                          );
                      }
                      return !1;
                  }).length
                  ? local_counter2++
                  : (local_counter2 = 0),
              (local_counter1 = getElem(
                  '.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]'
              ).filter(':not([role="listitem"].x1n2onr6)').length),
              getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                  if (
                      $(this)
                          .find("div,i")
                          .filter(function () {
                              return (
                                  startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                                  startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                              );
                          }).length > 0 ||
                      $(this).find('.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1')
                          .length > 0
                  ) {
                      var e = !0;
                      return (
                          $(this)
                              .find("span")
                              .each(function () {
                                  $(this) &&
                                      (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                          startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                      (e = !1);
                              }),
                          e
                      );
                  }
                  return !1;
              }).length > 0 &&
                  (local_counter1 = getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(
                      function () {
                          if (
                              $(this)
                                  .find("div,i")
                                  .filter(function () {
                                      return (
                                          startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                                          startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                                      );
                                  }).length > 0 ||
                              $(this).find(
                                  '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                              ).length > 0
                          ) {
                              var e = !0;
                              return (
                                  $(this)
                                      .find("span")
                                      .each(function () {
                                          $(this) &&
                                              (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                                  startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                              (e = !1);
                                      }),
                                  e
                              );
                          }
                          return !1;
                      }
                  ).length),
              window.scrollTo(0, document.body.scrollHeight),
              setTimeout(function () {
                  getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary").length > 0 &&
                      getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary")[0].click();
              }, 700),
              setTimeout(function () {
                  scrollToBottom(e + 1);
              }, 3e3),
              (counter2 = e + 1),
              updatePopup(1)));
}
function tab1_start_process() {
    1 == scriptIsRunning &&
        ((iElem = getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]').filter(
            ':not([role="listitem"].x1n2onr6)'
        )),
        getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
            if (
                $(this)
                    .find("div,i")
                    .filter(function () {
                        return (
                            startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                            startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                        );
                    }).length > 0 ||
                $(this).find('.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1')
                    .length > 0
            ) {
                var e = !0;
                return (
                    $(this)
                        .find("span")
                        .each(function () {
                            $(this) &&
                                (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                    startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                (e = !1);
                        }),
                    e
                );
            }
            return !1;
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                if (
                    $(this)
                        .find("div,i")
                        .filter(function () {
                            return (
                                startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                                startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                            );
                        }).length > 0 ||
                    $(this).find('.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1')
                        .length > 0
                ) {
                    var e = !0;
                    return (
                        $(this)
                            .find("span")
                            .each(function () {
                                $(this) &&
                                    (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                        startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                    (e = !1);
                            }),
                        e
                    );
                }
                return !1;
            })),
        (iNr = 0),
        tab1_scroll_page &&
            iElem.length > 1 &&
            ((iNr =
                getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]').filter(
                    ':not([role="listitem"].x1n2onr6)'
                ).length - 1),
            getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                if (
                    $(this)
                        .find("div,i")
                        .filter(function () {
                            return (
                                startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                                startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                            );
                        }).length > 0 ||
                    $(this).find('.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1')
                        .length > 0
                ) {
                    var e = !0;
                    return (
                        $(this)
                            .find("span")
                            .each(function () {
                                $(this) &&
                                    (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                        startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                    (e = !1);
                            }),
                        e
                    );
                }
                return !1;
            }).length > 1 &&
                (iNr =
                    getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                        if (
                            $(this)
                                .find("div,i")
                                .filter(function () {
                                    return (
                                        startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                                        startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                                    );
                                }).length > 0 ||
                            $(this).find(
                                '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                            ).length > 0
                        ) {
                            var e = !0;
                            return (
                                $(this)
                                    .find("span")
                                    .each(function () {
                                        $(this) &&
                                            (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                                startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                            (e = !1);
                                    }),
                                e
                            );
                        }
                        return !1;
                    }).length - 1)),
        tab1_process1());
}
function tab1_process1() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 >= tab1_reminders_limit_per_run
              ? stopScript("We reached the limitation set in settings for this run!")
              : tab1_skip_from_top && tab1_skip_from_top_nr > 0 && tab1_skip_from_top_nr > counter4
                ? (counter4++, tab1_removeAndGoToNext(!1))
                : (counter3++,
                  0 == tab1_reminder_ignore_days ||
                  0 == $(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").length ||
                  ($(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").length > 0 &&
                      0 ==
                          obj.remindListSent.hasOwnProperty(
                              $(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").text()
                          )) ||
                  ($(iElem[iNr])
                      .find("div a")
                      .filter(function () {
                          return (
                              $(this).attr("role") &&
                              "link" == $(this).attr("role").toLowerCase() &&
                              $(this).attr("href") &&
                              $(this).attr("href").indexOf("/user/") > -1 &&
                              0 == $(this).find("image").length
                          );
                      }).length > 0 &&
                      0 ==
                          obj.remindListSent.hasOwnProperty(
                              $(iElem[iNr])
                                  .find("div a")
                                  .filter(function () {
                                      return (
                                          $(this).attr("role") &&
                                          "link" == $(this).attr("role").toLowerCase() &&
                                          $(this).attr("href") &&
                                          $(this).attr("href").indexOf("/user/") > -1 &&
                                          0 == $(this).find("image").length
                                      );
                                  })
                                  .text()
                          ))
                      ? (((randTwoNumbers(0, 100) < 40 && tab1_scroll_page) ||
                            (randTwoNumbers(0, 100) < 20 && !tab1_scroll_page)) &&
                            window.scrollTo(0, $(iElem[iNr]).offset().top - 400),
                        tab1_process2())
                      : tab1_removeAndGoToNext(!1)));
}
function tab1_removeAndGoToNext(e) {
    1 == scriptIsRunning &&
        (updatePopup(1),
        $(iElem[iNr]).remove(),
        tab1_scroll_page ? iNr-- : iNr++,
        iNr < 0 || iNr >= iElem.length
            ? (!tab1_scroll_page &&
                  getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary").length > 0) ||
              isThisNewFbDesign2020()
                ? (getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary").length > 0 &&
                      getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary")[0].click(),
                  window.scrollTo(0, document.body.scrollHeight),
                  counter2++,
                  updatePopup(1),
                  setTimeout(function () {
                      1 == scriptIsRunning &&
                          ((iElem = getElem(
                              '.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]'
                          ).filter(':not([role="listitem"].x1n2onr6)')),
                          getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                              if (
                                  $(this)
                                      .find("div,i")
                                      .filter(function () {
                                          return (
                                              startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                                              startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                                          );
                                      }).length > 0 ||
                                  $(this).find(
                                      '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                                  ).length > 0
                              ) {
                                  var e = !0;
                                  return (
                                      $(this)
                                          .find("span")
                                          .each(function () {
                                              $(this) &&
                                                  (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                                      startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                                  (e = !1);
                                          }),
                                      e
                                  );
                              }
                              return !1;
                          }).length > 0 &&
                              (iElem = getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(
                                  function () {
                                      if (
                                          $(this)
                                              .find("div,i")
                                              .filter(function () {
                                                  return (
                                                      startsWithSafe(
                                                          attrSafe(this, "aria-label"),
                                                          phraseSafe("more")
                                                      ) ||
                                                      startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                                                  );
                                              }).length > 0 ||
                                          $(this).find(
                                              '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                                          ).length > 0
                                      ) {
                                          var e = !0;
                                          return (
                                              $(this)
                                                  .find("span")
                                                  .each(function () {
                                                      $(this) &&
                                                          (startsWithSafe(
                                                              textSafe(this),
                                                              phraseSafe("administrator")
                                                          ) ||
                                                              startsWithSafe(
                                                                  textSafe(this),
                                                                  phraseSafe("moderator")
                                                              )) &&
                                                          (e = !1);
                                                  }),
                                              e
                                          );
                                      }
                                      return !1;
                                  }
                              )),
                          iElem.length > 0
                              ? ((iNr = 0), tab1_process1())
                              : e
                                ? stopScript("We have scanned the whole list!")
                                : (window.scrollTo(0, 0),
                                  setTimeout(function () {
                                      window.scrollTo(0, document.body.scrollHeight);
                                  }, 900),
                                  setTimeout(function () {
                                      tab1_removeAndGoToNext(!0);
                                  }, 5e3)));
                  }, 5e3))
                : e
                  ? stopScript("We have scanned the whole list!")
                  : (window.scrollTo(0, 0),
                    setTimeout(function () {
                        window.scrollTo(0, document.body.scrollHeight);
                    }, 900),
                    setTimeout(function () {
                        tab1_removeAndGoToNext(!0);
                    }, 5e3))
            : setTimeout(function () {
                  tab1_process1();
              }, 500));
}
function tab1_process2() {
    1 == scriptIsRunning &&
        ((inputs1 = isThisNewFbDesign2020()
            ? $(iElem[iNr])
                  .find("div,i")
                  .filter(function () {
                      return (
                          startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                          startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                      );
                  })
            : $(iElem[iNr])
                  .find("._5aj7 ._4bl9 a")
                  .filter(function () {
                      return $(this).attr("href") && $(this).attr("href").indexOf("action=resend") >= 0;
                  })).length > 0
            ? ($(inputs1)[0].click(),
              isThisNewFbDesign2020()
                  ? setTimeout(function () {
                        chooseSendReminderFromMenu(0);
                    }, 1e3)
                  : $(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").length > 0
                    ? tab1_confirmResendInvitation(
                          $(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").text(),
                          0
                      )
                    : $(iElem[iNr])
                            .find("div a")
                            .filter(function () {
                                return (
                                    $(this).attr("role") &&
                                    "link" == $(this).attr("role").toLowerCase() &&
                                    $(this).attr("href") &&
                                    $(this).attr("href").indexOf("/user/") > -1 &&
                                    0 == $(this).find("image").length
                                );
                            }).length > 0
                      ? tab1_confirmResendInvitation(
                            $(iElem[iNr])
                                .find("div a")
                                .filter(function () {
                                    return (
                                        $(this).attr("role") &&
                                        "link" == $(this).attr("role").toLowerCase() &&
                                        $(this).attr("href") &&
                                        $(this).attr("href").indexOf("/user/") > -1 &&
                                        0 == $(this).find("image").length
                                    );
                                })
                                .text(),
                            0
                        )
                      : tab1_confirmResendInvitation("noname", 0))
            : (inputs1 = $(iElem[iNr]).find(".uiPopover ._p._517h")).length > 0
              ? ($(inputs1)[0].click(),
                setTimeout(function () {
                    chooseSendReminderFromMenu(0);
                }, 1e3))
              : tab1_removeAndGoToNext(!1));
}
function chooseSendReminderFromMenu(e) {
    1 == scriptIsRunning &&
        ((inputs2 = isThisNewFbDesign2020()
            ? getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                  return startsWithSafe($(this).find("span").text(), getLocalizedPhrase("sendReminder"));
              })
            : getElem(".uiContextualLayer ._54nf ._54nc", ".hidden_elem ._54nf ._54nc").filter(function () {
                  return $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("action=resend") >= 0;
              })).length > 0
            ? ($(inputs2)[0].click(),
              $(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").length > 0
                  ? tab1_confirmResendInvitation(
                        $(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").text(),
                        0
                    )
                  : $(iElem[iNr])
                          .find("div a")
                          .filter(function () {
                              return (
                                  $(this).attr("role") &&
                                  "link" == $(this).attr("role").toLowerCase() &&
                                  $(this).attr("href") &&
                                  $(this).attr("href").indexOf("/user/") > -1 &&
                                  0 == $(this).find("image").length
                              );
                          }).length > 0
                    ? tab1_confirmResendInvitation(
                          $(iElem[iNr])
                              .find("div a")
                              .filter(function () {
                                  return (
                                      $(this).attr("role") &&
                                      "link" == $(this).attr("role").toLowerCase() &&
                                      $(this).attr("href") &&
                                      $(this).attr("href").indexOf("/user/") > -1 &&
                                      0 == $(this).find("image").length
                                  );
                              })
                              .text(),
                          0
                      )
                    : tab1_confirmResendInvitation("noname", 0))
            : e < 2 &&
                0 ==
                    getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                        return "remove invitation" == castToLower($(this).find("span").text());
                    }).length
              ? (e++,
                tab1_scroll_page && tab1_scroll_page_nr > 50
                    ? setTimeout(function () {
                          chooseSendReminderFromMenu(e);
                      }, 2e3)
                    : tab1_scroll_page && tab1_scroll_page_nr > 40
                      ? setTimeout(function () {
                            chooseSendReminderFromMenu(e);
                        }, 1e3)
                      : setTimeout(function () {
                            chooseSendReminderFromMenu(e);
                        }, 800))
              : (1 ==
                    (inputs3 = getElem(
                        ".uiContextualLayer ._54nf ._54nc ._54nh",
                        ".hidden_elem ._54nf ._54nc ._54nh"
                    ).filter(function () {
                        return $(this).text() && "Reminder sent" == castToLower($(this).text());
                    })).length &&
                    $(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").length > 0 &&
                    ((obj.remindListSent[
                        $(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").text()
                    ] = parseInt(Math.floor(Date.now() / 1e3))),
                    api.storage.local.set(obj)),
                tab1_removeAndGoToNext(!1)));
}
function tab1_confirmResendInvitation(e, t) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 ||
                    getElem("div").filter(function () {
                        return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("confirm"));
                    }).length > 0 ||
                    getElem('div[role="dialog"] div[role="button"]').filter(function () {
                        return (
                            $(this)
                                .find("span")
                                .filter(function () {
                                    return sLower($(this).text()) === sLower(getLocalizedPhrase("confirm"));
                                }).length > 0
                        );
                    }).length > 0
                        ? (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 &&
                              getElem("._4t2a .uiOverlayFooter .layerConfirm")[0].click(),
                          getElem("div").filter(function () {
                              return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("confirm"));
                          }).length > 0
                              ? getElem("div")
                                    .filter(function () {
                                        return startsWithSafe(
                                            $(this).attr("aria-label"),
                                            getLocalizedPhrase("confirm")
                                        );
                                    })[0]
                                    .click()
                              : getElem('div[role="dialog"] div[role="button"]').filter(function () {
                                    return (
                                        $(this)
                                            .find("span")
                                            .filter(function () {
                                                return sLower($(this).text()) === sLower(getLocalizedPhrase("confirm"));
                                            }).length > 0
                                    );
                                }).length > 0 &&
                                getElem('div[role="dialog"] div[role="button"]')
                                    .filter(function () {
                                        return (
                                            $(this)
                                                .find("span")
                                                .filter(function () {
                                                    return (
                                                        sLower($(this).text()) === sLower(getLocalizedPhrase("confirm"))
                                                    );
                                                }).length > 0
                                        );
                                    })[0]
                                    .click(),
                          (obj.remindListSent[e] = parseInt(Math.floor(Date.now() / 1e3))),
                          api.storage.local.set(obj),
                          counter1++,
                          updatePopup(1),
                          TotalClicksForAllTime++,
                          clearTimeout(_timeCheckLimit),
                          (_timeCheckLimit = setTimeout(function () {
                              checkLimitationPopup();
                          }, 1800)),
                          setTimeout(function () {
                              tab1_removeAndGoToNext(!1);
                          }, getTimeoutAfterClick1()))
                        : t < 3
                          ? (t++,
                            tab1_scroll_page && tab1_scroll_page_nr > 50
                                ? setTimeout(function () {
                                      tab1_confirmResendInvitation(e, t);
                                  }, 8e3)
                                : tab1_scroll_page && tab1_scroll_page_nr > 40
                                  ? setTimeout(function () {
                                        tab1_confirmResendInvitation(e, t);
                                    }, 6e3)
                                  : setTimeout(function () {
                                        tab1_confirmResendInvitation(e, t);
                                    }, 1800))
                          : tab1_removeAndGoToNext(!1));
            },
            randTwoNumbers(1600, 2200)
        );
}
function iTh(e, t) {}
function runScript2() {
    (ignoreTemporaryAdminList.length = 0),
        document.location.href.indexOf("//m.facebook.com") > -1
            ? alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!")
            : 1 != verType || temporaryPro
              ? document.location.href.indexOf("/groups/") > -1
                  ? (saveQuickVars(),
                    tab2_remove_exclusion_textArr.length > 0 &&
                        !tab2_remove_exclusion &&
                        alert(
                            "ATTENTION! You added users to ignore but didn't enable the option to actually ignore them! If you want to ignore them, stop the script and enable the checkbox!"
                        ),
                    tab2_remove_by_list_only_textArr.length > 0 && !tab2_remove_by_list_only
                        ? confirm(
                              "ATTENTION! You set the list of users to remove but not enabled that feature. So SCRIPT WILL REMOVE ALL USERS, click Cancel to change settings or Continue/Ok to ignore and delete them all."
                          ) && (destroyPopupInfo(), runScript21())
                        : (destroyPopupInfo(), runScript21()))
                  : alert(
                        "This script works in groups only! Open your group, go to members sections and run script there."
                    )
              : alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)");
}
function isMoreBtn(e) {
    var t = $(e).attr("aria-label");
    return startsWithSafe(t, getLocalizedPhrase("more")) || startsWithSafe(t, getLocalizedPhrase("more2"));
}
function runScript21() {
    createPopup(), (scriptIsRunning = 1), runScript22(0);
}
function runScript22() {
    1 == scriptIsRunning &&
        (getElem(".fbProfileBrowserResult .fbProfileBrowserList ._gse:visible").not(
            "#groupsMemberSection_admins_moderators .fbProfileBrowserList ._gse"
        ).length > 2 ||
        getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
            if (
                $(this)
                    .find("div,i")
                    .filter(function () {
                        return isMoreBtn(this);
                    }).length > 0 ||
                $(this).find('.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1')
                    .length > 0
            ) {
                var e = !0;
                return (
                    $(this)
                        .find("span")
                        .each(function () {
                            var t = $(this).text();
                            (startsWithSafe(t, getLocalizedPhrase("administrator")) ||
                                startsWithSafe(t, getLocalizedPhrase("moderator"))) &&
                                (e = !1);
                        }),
                    e
                );
            }
            return !1;
        }).length > 0
            ? (getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                  if (
                      $(this)
                          .find("div,i")
                          .filter(function () {
                              return isMoreBtn(this);
                          }).length > 0 ||
                      $(this).find('.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1')
                          .length > 0
                  ) {
                      var e = !1;
                      return (
                          $(this)
                              .find("span")
                              .each(function () {
                                  var t = $(this).text();
                                  (startsWithSafe(t, getLocalizedPhrase("administrator")) ||
                                      startsWithSafe(t, getLocalizedPhrase("moderator"))) &&
                                      (e = !0);
                              }),
                          e
                      );
                  }
                  return !1;
              }).length > 0 &&
                  getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]')
                      .filter(function () {
                          if (
                              $(this)
                                  .find("div,i")
                                  .filter(function () {
                                      return isMoreBtn(this);
                                  }).length > 0
                          ) {
                              var e = !1;
                              return (
                                  $(this)
                                      .find("span")
                                      .each(function () {
                                          var t = $(this).text();
                                          (startsWithSafe(t, getLocalizedPhrase("administrator")) ||
                                              startsWithSafe(t, getLocalizedPhrase("moderator"))) &&
                                              (e = !0);
                                      }),
                                  e
                              );
                          }
                          return !1;
                      })
                      .each(function () {
                          $(this) &&
                              $(this)
                                  .find(
                                      '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                                  )
                                  .filter(function () {
                                      return 0 == $(this).find("image").length;
                                  }).length > 0 &&
                              $(this)
                                  .find(
                                      '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                                  )
                                  .filter(function () {
                                      return 0 == $(this).find("image").length;
                                  })
                                  .text().length > 0 &&
                              ignoreTemporaryAdminList.push(
                                  $(this)
                                      .find(
                                          '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                                      )
                                      .filter(function () {
                                          return 0 == $(this).find("image").length;
                                      })
                                      .text()
                              );
                      }),
              tab2_start_process())
            : fixEmail_cmarsh > 0
              ? (fixEmail_cmarsh % 2 == 0 ? $(window).scrollTop(0) : window.scrollTo(0, document.body.scrollHeight),
                ++fixEmail_cmarsh > 7 && (fixEmail_cmarsh = 0),
                setTimeout(function () {
                    runScript22();
                }, 2e3))
              : stopScript(
                    "I don't see a list of members on this page. CHECK that you run it in the correct place OR maybe Facebook made any change to this page. Please, printscreen this full page and send me email: " +
                        _email
                ));
}
function tab2_start_process() {
    1 == scriptIsRunning &&
        (updatePopup(2),
        (tab2_skip_remove_pages = !1),
        (iElem = isThisNewFbDesign2020()
            ? tab2_skip_remove_pages
                ? getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                      if (
                          $(this)
                              .find("div,i")
                              .filter(function () {
                                  return isMoreBtn(this);
                              }).length > 0 ||
                          $(this).find(
                              '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                          ).length > 0
                      ) {
                          var e = !0;
                          return (
                              $(this)
                                  .find("span")
                                  .each(function () {
                                      var t = $(this).text();
                                      (startsWithSafe(t, getLocalizedPhrase("administrator")) ||
                                          startsWithSafe(t, getLocalizedPhrase("moderator")) ||
                                          includesSafe(t, getLocalizedPhrase("like"))) &&
                                          (e = !1);
                                  }),
                              e
                          );
                      }
                      return !1;
                  })
                : getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(function () {
                      var e =
                              $(this)
                                  .find("div,i")
                                  .filter(function () {
                                      return isMoreBtn(this);
                                  }).length > 0,
                          t =
                              $(this).find(
                                  '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                              ).length > 0;
                      if (e || t) {
                          var r = !0;
                          return (
                              $(this)
                                  .find("span")
                                  .each(function () {
                                      (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                          startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                          (r = !1);
                                  }),
                              r
                          );
                      }
                      return !1;
                  })
            : tab2_skip_remove_pages
              ? getElem(".fbProfileBrowserResult .fbProfileBrowserList ._gse:visible").not(
                    "#groupsMemberSection_admins_moderators .fbProfileBrowserList ._gse,#groupsMemberSection_page_members .fbProfileBrowserList ._gse"
                )
              : getElem(".fbProfileBrowserResult .fbProfileBrowserList ._gse:visible").not(
                    "#groupsMemberSection_admins_moderators .fbProfileBrowserList ._gse"
                )),
        debug && console.log("Q start, elems: " + iElem.length),
        (iNr = 0),
        tab2_process1());
}
function tab2_process1() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 - OLDcounter1 >= tab2_remove_limit_per_run
              ? tab2_auto_restart
                  ? restartTab(2, tab2_auto_restart_minutes)
                  : stopScript("We reached the limitation set in settings for this run!")
              : tab2_process2());
}
function tab2_removeAndGoToNext(e, t) {
    (tab2_skip_remove_pages = !1),
        1 == scriptIsRunning &&
            (debug && console.log("We are here 1, iNr=" + iNr + ". iElem.length=" + iElem.length),
            (isThisNewFbDesign2020() && !t) ||
                !$(iElem[iNr]) ||
                (debug && console.log("Q we remove him from the list - ERROR!!!!!!!!!!!!:"), $(iElem[iNr]).remove()),
            t
                ? (isThisNewFbDesign2020()
                      ? tab2_skip_remove_pages
                          ? (debug && console.log("qq get 2"),
                            (iElem = getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(
                                function () {
                                    if (
                                        $(this)
                                            .find("div,i")
                                            .filter(function () {
                                                return isMoreBtn(this);
                                            }).length > 0 ||
                                        $(this).find(
                                            '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                                        ).length > 0
                                    ) {
                                        var e = !0;
                                        return (
                                            $(this)
                                                .find("span")
                                                .each(function () {
                                                    var t = $(this).text();
                                                    (startsWithSafe(t, getLocalizedPhrase("administrator")) ||
                                                        startsWithSafe(t, getLocalizedPhrase("moderator")) ||
                                                        includesSafe(t, getLocalizedPhrase("like"))) &&
                                                        (e = !1);
                                                }),
                                            e
                                        );
                                    }
                                    return !1;
                                }
                            )))
                          : (debug && console.log("qq get 1"),
                            (iElem = getNewUIMainScrollOnly('div[data-visualcompletion="ignore-dynamic"]').filter(
                                function () {
                                    if (
                                        $(this)
                                            .find("div,i")
                                            .filter(function () {
                                                return isMoreBtn(this);
                                            }).length > 0 ||
                                        $(this).find(
                                            '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                                        ).length > 0
                                    ) {
                                        var e = !0;
                                        return (
                                            $(this)
                                                .find("span")
                                                .each(function () {
                                                    (startsWithSafe(textSafe(this), phraseSafe("administrator")) ||
                                                        startsWithSafe(textSafe(this), phraseSafe("moderator"))) &&
                                                        (e = !1);
                                                }),
                                            e
                                        );
                                    }
                                    return !1;
                                }
                            )))
                      : (debug && console.log("qq get 3"),
                        (iElem = tab2_skip_remove_pages
                            ? getElem(".fbProfileBrowserResult .fbProfileBrowserList ._gse:visible").not(
                                  "#groupsMemberSection_admins_moderators .fbProfileBrowserList ._gse,#groupsMemberSection_page_members .fbProfileBrowserList ._gse"
                              )
                            : getElem(".fbProfileBrowserResult .fbProfileBrowserList ._gse:visible").not(
                                  "#groupsMemberSection_admins_moderators .fbProfileBrowserList ._gse"
                              ))),
                  debug && console.log("After we finish, new elems 1:" + iElem.length),
                  iElem.length > 0
                      ? ((iNr = 0), tab2_process1())
                      : e
                        ? tab2_auto_restart
                            ? restartTab(2, tab2_auto_restart_minutes)
                            : stopScript("We have scanned the whole list!")
                        : (window.scrollTo(0, document.body.scrollHeight),
                          setTimeout(function () {
                              tab2_removeAndGoToNext(!0, t);
                          }, 5e3)))
                : ((tab2_skip_remove_pages = !1),
                  ++iNr < 0 || iNr >= iElem.length
                      ? (debug && console.log("We are here 2"),
                        window.scrollTo(0, document.body.scrollHeight),
                        isThisNewFbDesign2020() ||
                        getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary").length > 0
                            ? (getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary").length >
                                  0 &&
                                  getElem(
                                      ".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary"
                                  )[0].click(),
                              setTimeout(function () {
                                  1 == scriptIsRunning &&
                                      (isThisNewFbDesign2020()
                                          ? tab2_skip_remove_pages
                                              ? (debug && console.log("qq get 2"),
                                                (iElem = getNewUIMainScrollOnly(
                                                    'div[data-visualcompletion="ignore-dynamic"]'
                                                ).filter(function () {
                                                    if (
                                                        $(this)
                                                            .find("div,i")
                                                            .filter(function () {
                                                                return isMoreBtn(this);
                                                            }).length > 0 ||
                                                        $(this).find(
                                                            '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                                                        ).length > 0
                                                    ) {
                                                        var e = !0;
                                                        return (
                                                            $(this)
                                                                .find("span")
                                                                .each(function () {
                                                                    (startsWithSafe(
                                                                        textSafe(this),
                                                                        phraseSafe("administrator")
                                                                    ) ||
                                                                        startsWithSafe(
                                                                            textSafe(this),
                                                                            phraseSafe("moderator")
                                                                        ) ||
                                                                        startsWithSafe(
                                                                            textSafe(this),
                                                                            phraseSafe("like")
                                                                        )) &&
                                                                        (e = !1);
                                                                }),
                                                            e
                                                        );
                                                    }
                                                    return !1;
                                                })))
                                              : (debug && console.log("qq get 1"),
                                                (iElem = getNewUIMainScrollOnly(
                                                    'div[data-visualcompletion="ignore-dynamic"]'
                                                ).filter(function () {
                                                    if (
                                                        $(this)
                                                            .find("div,i")
                                                            .filter(function () {
                                                                return isMoreBtn(this);
                                                            }).length > 0 ||
                                                        $(this).find(
                                                            '.ozuftl9m div[role="button"] i[data-visualcompletion="css-img"].hu5pjgll.lzf7d6o1'
                                                        ).length > 0
                                                    ) {
                                                        var e = !0;
                                                        return (
                                                            $(this)
                                                                .find("span")
                                                                .each(function () {
                                                                    (startsWithSafe(
                                                                        textSafe(this),
                                                                        phraseSafe("administrator")
                                                                    ) ||
                                                                        startsWithSafe(
                                                                            textSafe(this),
                                                                            phraseSafe("moderator")
                                                                        )) &&
                                                                        (e = !1);
                                                                }),
                                                            e
                                                        );
                                                    }
                                                    return !1;
                                                })))
                                          : (debug && console.log("qq get 3"),
                                            (iElem = tab2_skip_remove_pages
                                                ? getElem(
                                                      ".fbProfileBrowserResult .fbProfileBrowserList ._gse:visible"
                                                  ).not(
                                                      "#groupsMemberSection_admins_moderators .fbProfileBrowserList ._gse,#groupsMemberSection_page_members .fbProfileBrowserList ._gse"
                                                  )
                                                : getElem(
                                                      ".fbProfileBrowserResult .fbProfileBrowserList ._gse:visible"
                                                  ).not(
                                                      "#groupsMemberSection_admins_moderators .fbProfileBrowserList ._gse"
                                                  ))),
                                      debug && console.log("After we finish, new elems:" + iElem.length),
                                      iElem.length > 0
                                          ? ((iNr = 0), tab2_process1())
                                          : tab2_auto_restart
                                            ? restartTab(2, tab2_auto_restart_minutes)
                                            : stopScript("We have scanned the whole list!"));
                              }, 5e3))
                            : e
                              ? tab2_auto_restart
                                  ? restartTab(2, tab2_auto_restart_minutes)
                                  : stopScript("We have scanned the whole list!")
                              : setTimeout(function () {
                                    tab2_removeAndGoToNext(!0, !1);
                                }, 6e3))
                      : (debug && console.log("We are here 3"),
                        setTimeout(function () {
                            (tab2_skip_remove_pages = !1),
                                isThisNewFbDesign2020()
                                    ? debug && console.log("We are here 4")
                                    : ((iElem = tab2_skip_remove_pages
                                          ? getElem(".fbProfileBrowserResult .fbProfileBrowserList ._gse:visible").not(
                                                "#groupsMemberSection_admins_moderators .fbProfileBrowserList ._gse,#groupsMemberSection_page_members .fbProfileBrowserList ._gse"
                                            )
                                          : getElem(".fbProfileBrowserResult .fbProfileBrowserList ._gse:visible").not(
                                                "#groupsMemberSection_admins_moderators .fbProfileBrowserList ._gse"
                                            )),
                                      (iNr = 0)),
                                tab2_process1();
                        }, 500))));
}
function tab2_process2() {
    (tempUserNameWeAreRemoving = ""),
        1 == scriptIsRunning &&
            (tab2_removeInviteMember
                ? 0 == tab2_remove_inclusion_invitedMemberArr.length ||
                  (tab2_remove_inclusion_invitedMemberArr.length > 0 &&
                      arrayInStringFound(
                          tab2_remove_inclusion_invitedMemberArr,
                          $(iElem[iNr]).find(".x1lliihq").text()
                      ))
                    ? clickOnMoreButtonRemoveMembers()
                    : tab2_removeAndGoToNext(!1, !0)
                : $(iElem[iNr]) &&
                    $(iElem[iNr]).html() &&
                    ($(iElem[iNr]).html().indexOf("badge_type=ADMIN") > -1 ||
                        $(iElem[iNr]).html().indexOf("badge_type=MODERATOR") > -1)
                  ? (debug && console.log("Q REEEEMOVE admin from the list (NOT really removed)"),
                    tab2_removeAndGoToNext(!1, !0))
                  : isThisNewFbDesign2020() &&
                      $(iElem[iNr]) &&
                      $(iElem[iNr]).find("span").length > 0 &&
                      $(iElem[iNr])
                          .find("span")
                          .filter(function () {
                              var e = $(this).text();
                              return (
                                  startsWithSafe(e, getLocalizedPhrase("administrator")) ||
                                  startsWithSafe(e, getLocalizedPhrase("moderator"))
                              );
                          }).length > 0
                    ? (debug && console.log("Q REEEEMOVE admin from the list (NOT really removed) - 2"),
                      tab2_removeAndGoToNext(!1, !0))
                    : (tab2_remove_exclusion &&
                            tab2_remove_exclusion_textArr.length > 0 &&
                            $(iElem[iNr])
                                .find(
                                    '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                                )
                                .filter(function () {
                                    return 0 == $(this).find("image").length;
                                }).length > 0 &&
                            $(iElem[iNr])
                                .find(
                                    '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                                )
                                .filter(function () {
                                    return 0 == $(this).find("image").length;
                                })
                                .text().length > 0 &&
                            arrayInStringFound(
                                tab2_remove_exclusion_textArr,
                                $(iElem[iNr])
                                    .find(
                                        '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                                    )
                                    .filter(function () {
                                        return 0 == $(this).find("image").length;
                                    })
                                    .text()
                            )) ||
                        (ignoreTemporaryAdminList.length > 0 &&
                            arrayInStringFound(
                                ignoreTemporaryAdminList,
                                $(iElem[iNr])
                                    .find(
                                        '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                                    )
                                    .filter(function () {
                                        return 0 == $(this).find("image").length;
                                    })
                                    .text()
                            ))
                      ? (debug && console.log("Q user in ignore list"), tab2_removeAndGoToNext(!1, !0))
                      : tab2_remove_by_list_only && tab2_remove_by_list_only_textArr.length > 0
                        ? $(iElem[iNr])
                              .find(
                                  '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                              )
                              .filter(function () {
                                  return 0 == $(this).find("image").length;
                              }).length > 0 &&
                          $(iElem[iNr])
                              .find(
                                  '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                              )
                              .filter(function () {
                                  return 0 == $(this).find("image").length;
                              })
                              .text().length > 0 &&
                          arrayInStringFound(
                              tab2_remove_by_list_only_textArr,
                              $(iElem[iNr])
                                  .find(
                                      '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                                  )
                                  .filter(function () {
                                      return 0 == $(this).find("image").length;
                                  })
                                  .text()
                          )
                            ? ((tempUserNameWeAreRemoving = $(iElem[iNr])
                                  .find(
                                      '.uiProfileBlockContent ._60ri a,a[role="link"],.nc684nl6 div[role="button"],.xt0psk2 div[role="button"]'
                                  )
                                  .filter(function () {
                                      return 0 == $(this).find("image").length;
                                  })
                                  .text()),
                              clickOnMoreButtonRemoveMembers())
                            : (debug && console.log("Q user not in array to be removed, skip!"),
                              tab2_removeAndGoToNext(!1, !0))
                        : clickOnMoreButtonRemoveMembers());
}
function clickOnMoreButtonRemoveMembers() {
    (inputs1 = isThisNewFbDesign2020()
        ? $(iElem[iNr])
              .find("div,i")
              .filter(function () {
                  return isMoreBtn(this);
              })
        : $(iElem[iNr]).find(".uiPopover ._p._517h")),
        debug && console.log("Q users list inputs1: " + inputs1.length),
        inputs1.length > 0
            ? (window.scrollTo(0, $(inputs1[0]).offset().top - 300),
              setTimeout(function () {
                  $(inputs1)[0].click();
              }, 500),
              setTimeout(function () {
                  chooseRemoveMemberFromMenu(0);
              }, 2100))
            : tab2_removeAndGoToNext(!1, !0);
}
function chooseRemoveMemberFromMenu(e) {
    1 == scriptIsRunning &&
        (debug && console.log("HERE 1"),
        isThisNewFbDesign2020()
            ? tab2_removeInviteMember
                ? (inputs2 = getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                      return (
                          startsWithSafe($(this).find("span").text(), getLocalizedPhrase("removeMemberInvite")) ||
                          startsWithSafe($(this).find("span").text(), getLocalizedPhrase("removeMemberInvite", 1))
                      );
                  }))
                : tab2_removeBanMember
                  ? (inputs2 = getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                        return (
                            startsWithSafe($(this).find("span").text(), getLocalizedPhrase("banFromGroup")) ||
                            startsWithSafe($(this).find("span").text(), getLocalizedPhrase("banFromGroup", 1))
                        );
                    }))
                  : tab2_removePostPreapproval
                    ? (inputs2 = getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                          return (
                              startsWithSafe(
                                  $(this).find("span").text(),
                                  getLocalizedPhrase("removePostPreapproval")
                              ) ||
                              startsWithSafe(
                                  $(this).find("span").text(),
                                  getLocalizedPhrase("removePostPreapproval", 1)
                              )
                          );
                      }))
                    : 0 ==
                          (inputs2 = getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                              return (
                                  startsWithSafe($(this).find("span").text(), getLocalizedPhrase("removeMember")) ||
                                  startsWithSafe($(this).find("span").text(), getLocalizedPhrase("removeInvite")) ||
                                  startsWithSafe($(this).find("span").text(), getLocalizedPhrase("removeInvite", 1))
                              );
                          })).length &&
                      tab2_block_member &&
                      "en" == getCurrentFbLang() &&
                      (inputs2 = getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                          return (
                              startsWithSafe($(this).find("span").text(), getLocalizedPhrase("blockFromGroup")) ||
                              startsWithSafe($(this).find("span").text(), getLocalizedPhrase("banFromGroup")) ||
                              startsWithSafe($(this).find("span").text(), getLocalizedPhrase("removeInvite")) ||
                              startsWithSafe($(this).find("span").text(), getLocalizedPhrase("removeInvite", 1))
                          );
                      }))
            : (inputs2 = getElem(".uiContextualLayer ._54nf ._54nc", ".hidden_elem ._54nf ._54nc").filter(function () {
                  return (
                      ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/remove_member/") >= 0) ||
                      ($(this).attr("ajaxify") &&
                          $(this).attr("ajaxify").indexOf("action=remove") >= 0 &&
                          -1 == $(this).attr("ajaxify").indexOf("action=remove_a") &&
                          -1 == $(this).attr("ajaxify").indexOf("action=remove_mod"))
                  );
              })),
        debug && console.log("HERE 1:" + inputs2.length),
        inputs2.length > 0
            ? ($(inputs2)[0].click(), tab2_confirmRemoveMember(0))
            : e < 3
              ? (e++,
                setTimeout(function () {
                    chooseRemoveMemberFromMenu(e);
                }, 1800))
              : tab2_removeAndGoToNext(!1, !0));
}
function tab2_confirmRemoveMember(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    (isThisNewFbDesign2020() &&
                    (getElem('div[role="dialog"] div').filter(function () {
                        return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("confirm"));
                    }).length > 0 ||
                        getElem('div[role="dialog"] div').filter(function () {
                            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("removeNext"));
                        }).length > 0 ||
                        getElem('div[role="dialog"] div[role="button"]').filter(function () {
                            return (
                                $(this)
                                    .find("span")
                                    .filter(function () {
                                        var e = $(this).text();
                                        return (
                                            sLower(e) === sLower(getLocalizedPhrase("confirm")) ||
                                            sLower(e) === sLower(getLocalizedPhrase("removeNext"))
                                        );
                                    }).length > 0
                            );
                        }).length > 0)
                        ? (tab2_deleteActivity &&
                              getNewUIMainScrollOnly('div[role="dialog"] input[name="Delete Activity"]').length > 0 &&
                              getNewUIMainScrollOnly('div[role="dialog"] input[name="Delete Activity"]')[0].click(),
                          tab2_block_member &&
                              getNewUIMainScrollOnly('div[role="dialog"] input[name="Block Member"]').length > 0 &&
                              setTimeout(function () {
                                  getNewUIMainScrollOnly('div[role="dialog"] input[name="Block Member"]')[0].click();
                              }, 100),
                          tab2_deleteActivity &&
                              getNewUIMainScrollOnly('div[role="dialog"] div').filter(function () {
                                  return startsWithSafe($(this).attr("aria-label"), "Delete recent activity");
                              }).length > 0 &&
                              getNewUIMainScrollOnly('div[role="dialog"] div')
                                  .filter(function () {
                                      return startsWithSafe($(this).attr("aria-label"), "Delete recent activity");
                                  })[0]
                                  .click(),
                          tab2_block_member &&
                              getNewUIMainScrollOnly('div[role="dialog"] div').filter(function () {
                                  return (
                                      startsWithSafe($(this).attr("aria-label"), "Block ") &&
                                      !s($(this).attr("aria-label")).endsWith("future accounts")
                                  );
                              }).length > 0 &&
                              getNewUIMainScrollOnly('div[role="dialog"] div')
                                  .filter(function () {
                                      return startsWithSafe($(this).attr("aria-label"), "Block ");
                                  })[0]
                                  .click(),
                          tab2_block_member &&
                              getNewUIMainScrollOnly('div[role="dialog"] div').filter(function () {
                                  return (
                                      startsWithSafe($(this).attr("aria-label"), "Ban ") &&
                                      !s($(this).attr("aria-label")).endsWith("future accounts")
                                  );
                              }).length > 0 &&
                              getNewUIMainScrollOnly('div[role="dialog"] div')
                                  .filter(function () {
                                      return startsWithSafe($(this).attr("aria-label"), "Ban ");
                                  })[0]
                                  .click(),
                          setTimeout(function () {
                              1 == scriptIsRunning &&
                                  tab2_block_member_future_account &&
                                  getNewUIMainScrollOnly('div[role="dialog"] div').filter(function () {
                                      return (
                                          $(this).attr("aria-label") &&
                                          $(this).attr("aria-label").endsWith("future accounts")
                                      );
                                  }).length > 0 &&
                                  getNewUIMainScrollOnly('div[role="dialog"] div')
                                      .filter(function () {
                                          return (
                                              $(this).attr("aria-label") &&
                                              $(this).attr("aria-label").endsWith("future accounts")
                                          );
                                      })[0]
                                      .click();
                          }, 700),
                          setTimeout(function () {
                              1 == scriptIsRunning &&
                                  (getElem('div[role="dialog"] div').filter(function () {
                                      return (
                                          startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("confirm")) &&
                                          (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                                      );
                                  }).length > 0
                                      ? getElem('div[role="dialog"] div')
                                            .filter(function () {
                                                return (
                                                    startsWithSafe(
                                                        $(this).attr("aria-label"),
                                                        getLocalizedPhrase("confirm")
                                                    ) &&
                                                    (!$(this).attr("aria-disabled") ||
                                                        "true" != $(this).attr("aria-disabled"))
                                                );
                                            })[0]
                                            .click()
                                      : getElem('div[role="dialog"] div').filter(function () {
                                              return (
                                                  startsWithSafe(
                                                      $(this).attr("aria-label"),
                                                      getLocalizedPhrase("removeNext")
                                                  ) &&
                                                  (!$(this).attr("aria-disabled") ||
                                                      "true" != $(this).attr("aria-disabled"))
                                              );
                                          }).length > 0
                                        ? getElem('div[role="dialog"] div')
                                              .filter(function () {
                                                  return (
                                                      startsWithSafe(
                                                          $(this).attr("aria-label"),
                                                          getLocalizedPhrase("removeNext")
                                                      ) &&
                                                      (!$(this).attr("aria-disabled") ||
                                                          "true" != $(this).attr("aria-disabled"))
                                                  );
                                              })[0]
                                              .click()
                                        : getElem('div[role="dialog"] div[role="button"]').filter(function () {
                                              return (
                                                  $(this)
                                                      .find("span")
                                                      .filter(function () {
                                                          var e = $(this).text();
                                                          return (
                                                              sLower(e) === sLower(getLocalizedPhrase("confirm")) ||
                                                              sLower(e) === sLower(getLocalizedPhrase("removeNext"))
                                                          );
                                                      }).length > 0
                                              );
                                          }).length > 0 &&
                                          getElem('div[role="dialog"] div[role="button"]')
                                              .filter(function () {
                                                  return (
                                                      $(this)
                                                          .find("span")
                                                          .filter(function () {
                                                              var e = $(this).text();
                                                              return (
                                                                  sLower(e) === sLower(getLocalizedPhrase("confirm")) ||
                                                                  sLower(e) === sLower(getLocalizedPhrase("removeNext"))
                                                              );
                                                          }).length > 0
                                                  );
                                              })[0]
                                              .click(),
                                  tab2_block_member_ALL_groups &&
                                      setTimeout(function () {
                                          getElem(
                                              'div[role="dialog"] div[role="list"] input[role="switch"][aria-checked="false"]'
                                          ).length > 0 &&
                                              getElem(
                                                  'div[role="dialog"] div[role="list"] input[role="switch"][aria-checked="false"]'
                                              )[0].click();
                                      }, 800),
                                  setTimeout(function () {
                                      1 == scriptIsRunning &&
                                          (getElem('div[role="dialog"] div').filter(function () {
                                              return (
                                                  startsWithSafe(
                                                      $(this).attr("aria-label"),
                                                      getLocalizedPhrase("confirm")
                                                  ) &&
                                                  (!$(this).attr("aria-disabled") ||
                                                      "true" != $(this).attr("aria-disabled"))
                                              );
                                          }).length > 0
                                              ? getElem('div[role="dialog"] div')
                                                    .filter(function () {
                                                        return (
                                                            startsWithSafe(
                                                                $(this).attr("aria-label"),
                                                                getLocalizedPhrase("confirm")
                                                            ) &&
                                                            (!$(this).attr("aria-disabled") ||
                                                                "true" != $(this).attr("aria-disabled"))
                                                        );
                                                    })[0]
                                                    .click()
                                              : getElem('div[role="dialog"] div').filter(function () {
                                                      return (
                                                          startsWithSafe(
                                                              $(this).attr("aria-label"),
                                                              getLocalizedPhrase("removeNext")
                                                          ) &&
                                                          (!$(this).attr("aria-disabled") ||
                                                              "true" != $(this).attr("aria-disabled"))
                                                      );
                                                  }).length > 0
                                                ? getElem('div[role="dialog"] div')
                                                      .filter(function () {
                                                          return (
                                                              startsWithSafe(
                                                                  $(this).attr("aria-label"),
                                                                  getLocalizedPhrase("removeNext")
                                                              ) &&
                                                              (!$(this).attr("aria-disabled") ||
                                                                  "true" != $(this).attr("aria-disabled"))
                                                          );
                                                      })[0]
                                                      .click()
                                                : getElem('div[role="dialog"] div[role="button"]').filter(function () {
                                                      return (
                                                          $(this)
                                                              .find("span")
                                                              .filter(function () {
                                                                  var e = $(this).text();
                                                                  return (
                                                                      sLower(e) ===
                                                                          sLower(getLocalizedPhrase("confirm")) ||
                                                                      sLower(e) ===
                                                                          sLower(getLocalizedPhrase("removeNext"))
                                                                  );
                                                              }).length > 0
                                                      );
                                                  }).length > 0 &&
                                                  getElem('div[role="dialog"] div[role="button"]')
                                                      .filter(function () {
                                                          return (
                                                              $(this)
                                                                  .find("span")
                                                                  .filter(function () {
                                                                      var e = $(this).text();
                                                                      return (
                                                                          sLower(e) ===
                                                                              sLower(getLocalizedPhrase("confirm")) ||
                                                                          sLower(e) ===
                                                                              sLower(getLocalizedPhrase("removeNext"))
                                                                      );
                                                                  }).length > 0
                                                          );
                                                      })[0]
                                                      .click());
                                  }, 1800),
                                  counter1++,
                                  updatePopup(2),
                                  TotalClicksForAllTime++,
                                  memberRemovedCheckIfWeRemoveFromListToRemoveHimAsWell(tempUserNameWeAreRemoving),
                                  clearTimeout(_timeCheckLimit),
                                  (_timeCheckLimit = setTimeout(function () {
                                      checkLimitationPopup();
                                  }, 1900)),
                                  tab2_removeInviteMember || tab2_removeBanMember
                                      ? setTimeout(function () {
                                            tab2_removeAndGoToNext(!1, !0);
                                        }, getTimeoutAfterClick2())
                                      : setTimeout(function () {
                                            tab2_removeAndGoToNext(!1, !1);
                                        }, getTimeoutAfterClick2()));
                          }, 1400))
                        : tab2_removePostPreapproval &&
                            getElem("div").filter(function () {
                                return (
                                    startsWithSafe(
                                        $(this).attr("aria-label"),
                                        getLocalizedPhrase("confirmRemPostPreapproval")
                                    ) ||
                                    startsWithSafe(
                                        $(this).attr("aria-label"),
                                        getLocalizedPhrase("confirmRemPostPreapproval", 1)
                                    )
                                );
                            }).length > 0
                          ? (getElem("div").filter(function () {
                                return (
                                    startsWithSafe(
                                        $(this).attr("aria-label"),
                                        getLocalizedPhrase("confirmRemPostPreapproval")
                                    ) &&
                                    (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                                );
                            }).length > 0 &&
                                getElem("div")
                                    .filter(function () {
                                        return (
                                            startsWithSafe(
                                                $(this).attr("aria-label"),
                                                getLocalizedPhrase("confirmRemPostPreapproval")
                                            ) &&
                                            (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                                        );
                                    })[0]
                                    .click(),
                            getElem("div").filter(function () {
                                return (
                                    $(this).attr("aria-label") &&
                                    startsWithSafe(
                                        $(this).attr("aria-label"),
                                        getLocalizedPhrase("confirmRemPostPreapproval", 1)
                                    ) &&
                                    (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                                );
                            }).length > 0 &&
                                getElem("div")
                                    .filter(function () {
                                        return (
                                            $(this).attr("aria-label") &&
                                            startsWithSafe(
                                                $(this).attr("aria-label"),
                                                getLocalizedPhrase("confirmRemPostPreapproval", 1)
                                            ) &&
                                            (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                                        );
                                    })[0]
                                    .click(),
                            counter1++,
                            updatePopup(2),
                            TotalClicksForAllTime++,
                            memberRemovedCheckIfWeRemoveFromListToRemoveHimAsWell(tempUserNameWeAreRemoving),
                            clearTimeout(_timeCheckLimit),
                            (_timeCheckLimit = setTimeout(function () {
                                checkLimitationPopup();
                            }, 1800)),
                            setTimeout(function () {
                                tab2_removeAndGoToNext(!1, !1);
                            }, getTimeoutAfterClick2()))
                          : getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0
                            ? (getElem("._4t2a .uiOverlayFooter .layerConfirm")[0].click(),
                              counter1++,
                              updatePopup(2),
                              TotalClicksForAllTime++,
                              memberRemovedCheckIfWeRemoveFromListToRemoveHimAsWell(tempUserNameWeAreRemoving),
                              clearTimeout(_timeCheckLimit),
                              (_timeCheckLimit = setTimeout(function () {
                                  checkLimitationPopup();
                              }, 1800)),
                              setTimeout(function () {
                                  tab2_removeAndGoToNext(!1, !1);
                              }, getTimeoutAfterClick2()))
                            : e < 3
                              ? (e++,
                                setTimeout(function () {
                                    tab2_confirmRemoveMember(e);
                                }, 1800))
                              : tab2_removeAndGoToNext(!1, !1));
            },
            randTwoNumbers(1600, 2200)
        );
}
function memberRemovedCheckIfWeRemoveFromListToRemoveHimAsWell(e) {
    tab2_remove_by_list_only &&
        tab2_remove_by_list_only_textArr.length > 0 &&
        e &&
        e.length > 0 &&
        arrayInStringFound(tab2_remove_by_list_only_textArr, e) &&
        ((tab2_remove_by_list_only_text = removeItemFromTheStingList(tab2_remove_by_list_only_text, e, ",")),
        (tab2_remove_by_list_only_textArr.length = 0),
        tab2_remove_by_list_only_text.length > 1 &&
            (tab2_remove_by_list_only_textArr = tab2_remove_by_list_only_text.split(",").map(function (e) {
                return e.trim();
            })),
        api.storage.local.set({ tab2_remove_by_list_only_text: tab2_remove_by_list_only_text }, function () {}));
}
function removeItemFromTheStingList(e, t, r) {
    r = r || ",";
    for (
        var i = e.split(r).map(function (e) {
                return e.trim();
            }),
            n = 0;
        n < i.length;
        n++
    )
        if (i[n].toLowerCase() == t.toLowerCase()) return i.splice(n, 1), i.join(r);
    return e;
}
function runScript3() {
    (approvePosts = !0), (declinePosts = !1), runScript3b();
}
function runScript4() {
    (approvePosts = !1), (declinePosts = !0), runScript3b();
}
function runScript3b() {
    (clickButtonFromMenu = !0),
        (tempConfirmationToDeletePost = !1),
        document.location.href.indexOf("//m.facebook.com") > -1
            ? alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!")
            : verFree && !temporaryPro
              ? alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)")
              : document.location.href.indexOf("/groups/") > -1
                ? (saveQuickVars(),
                  isThisNewFbDesign2020()
                      ? (tab3_elab_posts_1 &&
                            (enableFeaturesNames.push("pending_posts"),
                            enableFeaturesNames.push("pending_posts2"),
                            enableFeaturesNames.push("pending_posts3")),
                        tab3_elab_posts_2 && enableFeaturesNames.push("member_reported_content"),
                        tab3_elab_posts_4 &&
                            (enableFeaturesNames.push("alerted"), enableFeaturesNames.push("alerted2")),
                        tab3_elab_posts_5 && enableFeaturesNames.push("potSpam"))
                      : (tab3_elab_posts_1 && enableFeaturesNames.push("queue=pending"),
                        tab3_elab_posts_2 && enableFeaturesNames.push("queue=reported"),
                        tab3_elab_posts_3 && !isThisNewFbDesign2020() && enableFeaturesNames.push("queue=flagged"),
                        tab3_elab_posts_4 &&
                            (enableFeaturesNames.push("queue=alerted"), enableFeaturesNames.push("queue=alerted2")),
                        tab3_elab_posts_5 && enableFeaturesNames.push("potSpam")),
                  0 == enableFeaturesNames.length
                      ? alert(
                            "You didn't choose what to check, please choose any of next options: Pending Posts, Member-Reported, Auto-Flagged or/and Kayword Alerts. And run the script in MODERATE GROUP tab."
                        )
                      : (destroyPopupInfo(), runScript31(-1)))
                : alert(
                      "This script works in groups only! Open your group, go to Moderator Tools sections and open the 'Pending posts' tab."
                  );
}
function compareTwoWords(e, t) {
    return castToLower(e) == t || castToLower(e).trim() == t;
}
function runScript31(e) {
    if (
        ((counter5 = e),
        (enableFeaturesNames.length = 0),
        isThisNewFbDesign2020()
            ? (tab3_elab_posts_1 &&
                  (enableFeaturesNames.push("pending_posts"),
                  enableFeaturesNames.push("pending_posts2"),
                  enableFeaturesNames.push("pending_posts3")),
              tab3_elab_posts_2 && enableFeaturesNames.push("member_reported_content"),
              tab3_elab_posts_4 && (enableFeaturesNames.push("alerted"), enableFeaturesNames.push("alerted2")),
              tab3_elab_posts_5 && enableFeaturesNames.push("potSpam"))
            : (tab3_elab_posts_1 && enableFeaturesNames.push("queue=pending"),
              tab3_elab_posts_2 && enableFeaturesNames.push("queue=reported"),
              tab3_elab_posts_3 && !isThisNewFbDesign2020() && enableFeaturesNames.push("queue=flagged"),
              tab3_elab_posts_4 &&
                  (enableFeaturesNames.push("queue=alerted"), enableFeaturesNames.push("queue=alerted2")),
              tab3_elab_posts_5 && enableFeaturesNames.push("potSpam")),
        0 == enableFeaturesNames.length)
    )
        alert(
            "You didn't choose what to check, please choose any of next options: Pending Posts, Member-Reported, Auto-Flagged or/and Kayword Alerts. And run the script in MODERATE GROUP tab."
        );
    else {
        if (
            -1 == counter5 &&
            (getElem("._1qkq ._4ks ._4-9.selected .mhm>a").length > 0 ||
                getNewUIMainScrollOnly('div[role="navigation"] span').length > 0)
        ) {
            debug && (console.log("verify:" + enableFeaturesNames[0]), console.log(enableFeaturesNames.length));
            for (var t = 0; t < enableFeaturesNames.length; t++) {
                if (
                    enableFeaturesNames[t] &&
                    getElem("._1qkq ._4ks ._4-9.selected .mhm>a").filter(function () {
                        return $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf(enableFeaturesNames[t]) >= 0;
                    }).length > 0
                ) {
                    counter5 = t;
                    break;
                }
                if (
                    enableFeaturesNames[t] &&
                    getNewUIMainScrollOnly('div[role="navigation"] span')
                        .filter(function () {
                            return (
                                $(this).text() &&
                                compareTwoWords($(this).text(), getLocalizedPhrase(enableFeaturesNames[t]))
                            );
                        })
                        .last()
                        .filter(function () {
                            return 0 == $(this).parents("a").length;
                        }).length > 0
                ) {
                    counter5 = t;
                    break;
                }
            }
        }
        -1 == counter5 && (counter5 = 0),
            createPopup(),
            (scriptIsRunning = 1),
            getElem("._1qkq ._4ks ._4-9.selected .mhm>a").filter(function () {
                return $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf(enableFeaturesNames[counter5]) >= 0;
            }).length > 0 ||
            getNewUIMainScrollOnly('div[role="navigation"] span')
                .filter(function () {
                    return (
                        $(this).text() &&
                        compareTwoWords($(this).text(), getLocalizedPhrase(enableFeaturesNames[counter5]))
                    );
                })
                .last()
                .filter(function () {
                    return 0 == $(this).parents("a").length;
                }).length > 0
                ? runScript32a(0)
                : (0 ==
                      (inputs3 = isThisNewFbDesign2020()
                          ? getNewUIMainScrollOnly('div[role="navigation"] span')
                                .filter(function () {
                                    return (
                                        $(this).text() &&
                                        compareTwoWords(
                                            $(this).text(),
                                            getLocalizedPhrase(enableFeaturesNames[counter5])
                                        )
                                    );
                                })
                                .last()
                          : getElem("._1qkq ._4ks ._4-9 .mhm>a").filter(function () {
                                return (
                                    $(this).attr("ajaxify") &&
                                    $(this).attr("ajaxify").indexOf(enableFeaturesNames[counter5]) >= 0
                                );
                            })).length &&
                      enableFeaturesNames.length > counter5 + 1 &&
                      (counter5++,
                      (inputs3 = isThisNewFbDesign2020()
                          ? getNewUIMainScrollOnly('div[role="navigation"] span')
                                .filter(function () {
                                    return (
                                        $(this).text() &&
                                        compareTwoWords(
                                            $(this).text(),
                                            getLocalizedPhrase(enableFeaturesNames[counter5])
                                        )
                                    );
                                })
                                .last()
                          : getElem("._1qkq ._4ks ._4-9 .mhm>a").filter(function () {
                                return (
                                    $(this).attr("ajaxify") &&
                                    $(this).attr("ajaxify").indexOf(enableFeaturesNames[counter5]) >= 0
                                );
                            }))),
                  0 == inputs3.length &&
                      enableFeaturesNames.length > counter5 + 1 &&
                      (counter5++,
                      (inputs3 = isThisNewFbDesign2020()
                          ? getNewUIMainScrollOnly('div[role="navigation"] span')
                                .filter(function () {
                                    return (
                                        $(this).text() &&
                                        compareTwoWords(
                                            $(this).text(),
                                            getLocalizedPhrase(enableFeaturesNames[counter5])
                                        )
                                    );
                                })
                                .last()
                          : getElem("._1qkq ._4ks ._4-9 .mhm>a").filter(function () {
                                return (
                                    $(this).attr("ajaxify") &&
                                    $(this).attr("ajaxify").indexOf(enableFeaturesNames[counter5]) >= 0
                                );
                            }))),
                  inputs3.length > 0
                      ? ($(inputs3)[0].click(),
                        setTimeout(function () {
                            1 == scriptIsRunning &&
                                (getElem("._1qkq ._4ks ._4-9.selected .mhm>a").filter(function () {
                                    return (
                                        $(this).attr("ajaxify") &&
                                        $(this).attr("ajaxify").indexOf(enableFeaturesNames[counter5]) >= 0
                                    );
                                }).length > 0 ||
                                getNewUIMainScrollOnly('div[role="navigation"] span')
                                    .filter(function () {
                                        return (
                                            $(this).text() &&
                                            compareTwoWords(
                                                $(this).text(),
                                                getLocalizedPhrase(enableFeaturesNames[counter5])
                                            )
                                        );
                                    })
                                    .last()
                                    .filter(function () {
                                        return 0 == $(this).parents("a").length;
                                    }).length > 0
                                    ? runScript32a(0)
                                    : setTimeout(function () {
                                          1 == scriptIsRunning &&
                                              (getElem("._1qkq ._4ks ._4-9.selected .mhm>a").filter(function () {
                                                  return (
                                                      $(this).attr("ajaxify") &&
                                                      $(this).attr("ajaxify").indexOf(enableFeaturesNames[counter5]) >=
                                                          0
                                                  );
                                              }).length > 0 ||
                                              getNewUIMainScrollOnly('div[role="navigation"] span')
                                                  .filter(function () {
                                                      return (
                                                          $(this).text() &&
                                                          compareTwoWords(
                                                              $(this).text(),
                                                              getLocalizedPhrase(enableFeaturesNames[counter5])
                                                          )
                                                      );
                                                  })
                                                  .last()
                                                  .filter(function () {
                                                      return 0 == $(this).parents("a").length;
                                                  }).length > 0
                                                  ? runScript32a(0)
                                                  : setTimeout(function () {
                                                        1 == scriptIsRunning && runScript32a(0);
                                                    }, 3e3));
                                      }, 3e3));
                        }, 3e3))
                      : goToNextVerificationTab3());
    }
}
function goToNextVerificationTab3() {
    (localBoolean1 = approvePosts),
        (localBoolean2 = declinePosts),
        counter5++,
        enableFeaturesNames.length <= counter5
            ? tab3_auto_restart
                ? ((counter5 = 0), restartTab(3, tab3_auto_restart_minutes))
                : stopScript(
                      "We verified all posts. If you want to run it again and again - enable Autorestart option."
                  )
            : restartTab(3, 0);
}
function runScript32a(e) {
    debug && console.log("We select what to do."),
        1 == scriptIsRunning &&
            ((enableFeaturesNames[counter5] &&
                ("queue=pending" == enableFeaturesNames[counter5] ||
                    "pending_posts" == enableFeaturesNames[counter5])) ||
            "pending_posts2" == enableFeaturesNames[counter5] ||
            "pending_posts3" == enableFeaturesNames[counter5]
                ? runScript32(e)
                : !enableFeaturesNames[counter5] ||
                    ("queue=reported" != enableFeaturesNames[counter5] &&
                        "member_reported_content" != enableFeaturesNames[counter5])
                  ? enableFeaturesNames[counter5] && "queue=flagged" == enableFeaturesNames[counter5]
                      ? runScript32c(e)
                      : !enableFeaturesNames[counter5] ||
                          ("queue=alerted" != enableFeaturesNames[counter5] &&
                              "alerted" != enableFeaturesNames[counter5] &&
                              "alerted2" != enableFeaturesNames[counter5])
                        ? !enableFeaturesNames[counter5] ||
                          ("queue=potSpam" != enableFeaturesNames[counter5] &&
                              "potSpam" != enableFeaturesNames[counter5])
                            ? goToNextVerificationTab3()
                            : runScript32e(e)
                        : runScript32d(e)
                  : runScript32b(e));
}
function tab3_scrollToBottom(e) {
    1 == scriptIsRunning &&
        (window.scrollTo(0, document.body.scrollHeight),
        setTimeout(function () {
            getElem(".uiMorePagerPrimary").length > 0 && getElem(".uiMorePagerPrimary")[0].click();
        }, 700));
}
function textInArray(e, t) {
    return !!t.some(function (t) {
        return e.toLowerCase().indexOf(t.toString().toLowerCase()) >= 0 && t.toString().length > 0;
    });
}
function runScript32(e) {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020()
            ? ((inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')),
              0 == inputs.length &&
                  getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                  (inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
              0 == inputs.length &&
                  (inputs = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })))
            : (inputs = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        inputs.length > 0
            ? tab3_start_process()
            : e > 2
              ? goToNextVerificationTab3()
              : (e++,
                tab3_scrollToBottom(),
                setTimeout(function () {
                    runScript32(e);
                }, 3700)));
}
function tab3_start_process() {
    1 == scriptIsRunning &&
        (updatePopup(3),
        isThisNewFbDesign2020()
            ? (0 == (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')).length &&
                  getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                  (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
              0 == iElem.length &&
                  (iElem = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })))
            : (iElem = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        (iNr = 0),
        tab3_process1());
}
function tab3_process1() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 +
                    counter2 +
                    counter3 +
                    counter4 +
                    counter6 -
                    (OLDcounter1 + OLDcounter2 + OLDcounter3 + OLDcounter4 + OLDcounter6) >=
                tab3_limit_per_run
              ? tab3_auto_restart
                  ? goToNextVerificationTab3()
                  : stopScript("We reached the limitation set in settings for this run!")
              : (randTwoNumbers(0, 100) < 40 &&
                    $(iElem[iNr]) &&
                    $(iElem[iNr]).offset() &&
                    window.scrollTo(0, $(iElem[iNr]).offset().top - 550),
                tab3_process2()));
}
function tab3_removeAndGoToNext(e) {
    1 == scriptIsRunning &&
        (e || $(iElem[iNr]).remove(),
        ++iNr < 0 || iNr >= iElem.length
            ? (tab3_scrollToBottom(),
              setTimeout(function () {
                  1 == scriptIsRunning &&
                      (isThisNewFbDesign2020()
                          ? (0 == (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')).length &&
                                getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                                (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
                            0 == iElem.length &&
                                (iElem = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                                    return (
                                        0 == $(this).find('div[role="progressbar"]').length &&
                                        $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                                        0 == $(this).parents('div[role="article"]').length
                                    );
                                })))
                          : (iElem = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                                return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
                            })),
                      iElem.length > 0 ? ((iNr = 0), tab3_process1()) : goToNextVerificationTab3());
              }, 4e3))
            : setTimeout(function () {
                  tab3_process1();
              }, 500));
}
var tempConfirmationToDeletePost = !1;
function tab3_process2() {
    1 == scriptIsRunning &&
        ((needToElaborateTab3 = !0),
        tab3_approve_posts_phrase_1Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_1Arr
            ) && (needToElaborateTab3 = !0)),
        needToElaborateTab3 &&
            tab3_approve_posts_phrase_2Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_2Arr
            ) || (needToElaborateTab3 = !0)),
        isThisNewFbDesign2020()
            ? declinePosts
                ? 0 ==
                      (inputs1 = $(iElem[iNr])
                          .find("div")
                          .filter(function () {
                              return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("decline"));
                          })).length &&
                  (inputs1 = $(iElem[iNr])
                      .find('div[role="button"]')
                      .filter(function () {
                          return (
                              startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("deletePost2")) &&
                              "true" !== $(this).attr("aria-disabled")
                          );
                      })).length > 0 &&
                  (tempConfirmationToDeletePost = !0)
                : (inputs1 = $(iElem[iNr])
                      .find("div")
                      .filter(function () {
                          return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("approve"));
                      }))
            : (inputs1 = $(iElem[iNr])
                  .find("._51xa ._4jy3._51sy")
                  .filter(function () {
                      return declinePosts
                          ? $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/delete/") >= 0
                          : ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/approve/") >= 0) ||
                                ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/keep/") >= 0);
                  })),
        inputs1.length > 0 && $(inputs1[0]).is(":visible") && needToElaborateTab3
            ? ($(inputs1)[0].click(),
              tempConfirmationToDeletePost
                  ? tab3_confirmDeletePopup(0)
                  : declinePosts
                    ? tab4_confirmRemoveMember(0)
                    : (counter1++,
                      updatePopup(3),
                      TotalClicksForAllTime++,
                      clearTimeout(_timeCheckLimit),
                      (_timeCheckLimit = setTimeout(function () {
                          checkLimitationPopup(), tab4_removeInfoAboutRemovedPost(0);
                      }, 1800)),
                      setTimeout(function () {
                          tab3_removeAndGoToNext(!0);
                      }, getTimeoutAfterClick3())))
            : tab3_removeAndGoToNext(!1));
}
function tab4_confirmRemoveMember(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    (getElem("._4t2a .uiOverlayFooter .layerConfirm").not(".hidden_elem .layerConfirm").length > 0 ||
                    isThisNewFbDesign2020()
                        ? (getElem("._4t2a .uiOverlayFooter .layerConfirm").not(".hidden_elem .layerConfirm").length >
                              0 &&
                              getElem("._4t2a .uiOverlayFooter .layerConfirm")
                                  .not(".hidden_elem .layerConfirm")[0]
                                  .click(),
                          counter1++,
                          updatePopup(3),
                          TotalClicksForAllTime++,
                          clearTimeout(_timeCheckLimit),
                          (_timeCheckLimit = setTimeout(function () {
                              checkLimitationPopup(), tab4_removeInfoAboutRemovedPost(0);
                          }, 1800)),
                          setTimeout(function () {
                              tab3_removeAndGoToNext(!0);
                          }, getTimeoutAfterClick3()))
                        : e < 3
                          ? (e++,
                            setTimeout(function () {
                                tab4_confirmRemoveMember(e);
                            }, 1800))
                          : 0 == counter5
                            ? ((counter5 = 1),
                              setTimeout(function () {
                                  tab3_start_process();
                              }, 7e3))
                            : tab3_removeAndGoToNext(!0));
            },
            randTwoNumbers(1600, 2200)
        );
}
function tab3_confirmDeletePopup(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    ($('div[role="dialog"] div[role="button"]').filter(function () {
                        return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("deleteConfirm1"));
                    }).length > 0
                        ? ($('div[role="dialog"] div[role="button"]')
                              .filter(function () {
                                  return startsWithSafe(
                                      $(this).attr("aria-label"),
                                      getLocalizedPhrase("deleteConfirm1")
                                  );
                              })[0]
                              .click(),
                          counter1++,
                          updatePopup(3),
                          TotalClicksForAllTime++,
                          clearTimeout(_timeCheckLimit),
                          (_timeCheckLimit = setTimeout(function () {
                              checkLimitationPopup(), tab4_removeInfoAboutRemovedPost(0);
                          }, 1800)),
                          setTimeout(function () {
                              tab3_removeAndGoToNext(!0);
                          }, getTimeoutAfterClick3()))
                        : e < 3
                          ? (e++,
                            setTimeout(function () {
                                tab3_confirmDeletePopup(e);
                            }, 1800))
                          : 0 == counter5
                            ? ((counter5 = 1),
                              setTimeout(function () {
                                  tab3_start_process();
                              }, 7e3))
                            : tab3_removeAndGoToNext(!0));
            },
            randTwoNumbers(1600, 2200)
        );
}
function tab4_removeInfoAboutRemovedPost(e) {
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
                            .remove());
            },
            randTwoNumbers(600, 1200)
        );
}
function runScript32b(e) {
    debug && console.log("Member reported content"),
        1 == scriptIsRunning &&
            (isThisNewFbDesign2020()
                ? ((inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')),
                  0 == inputs.length &&
                      getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                      (inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
                  0 == inputs.length &&
                      (inputs = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                          return (
                              0 == $(this).find('div[role="progressbar"]').length &&
                              $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                              0 == $(this).parents('div[role="article"]').length
                          );
                      })),
                  debug && console.log("MRC:" + inputs.length))
                : (inputs = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                      return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
                  })),
            inputs.length > 0
                ? (debug && console.log("start member reported:" + inputs.length), tab3_start_processb())
                : e > 2
                  ? goToNextVerificationTab3()
                  : (e++,
                    tab3_scrollToBottom(),
                    setTimeout(function () {
                        runScript32b(e);
                    }, 3700)));
}
function tab3_start_processb() {
    1 == scriptIsRunning &&
        (updatePopup(3),
        isThisNewFbDesign2020()
            ? (0 == (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')).length &&
                  getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                  (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
              0 == iElem.length &&
                  (iElem = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })))
            : (iElem = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        (iNr = 0),
        tab3_process1b());
}
function tab3_process1b() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
            getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel")[0].click(),
        getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]').filter(function () {
            return castToLower($(this).text()) == getLocalizedPhrase("ok");
        }).length > 0 &&
            (debug && console.log("click OK/confirm/keep?"),
            getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]')
                .filter(function () {
                    return castToLower($(this).text()) == getLocalizedPhrase("ok");
                })[0]
                .click()),
        checkFbLimitPopup()
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 +
                    counter2 +
                    counter3 +
                    counter4 +
                    counter6 -
                    (OLDcounter1 + OLDcounter2 + OLDcounter3 + OLDcounter4 + OLDcounter6) >=
                tab3_limit_per_run
              ? tab3_auto_restart
                  ? goToNextVerificationTab3()
                  : stopScript("We reached the limitation set in settings for this run!")
              : (randTwoNumbers(0, 100) < 40 &&
                    $(iElem[iNr]) &&
                    $(iElem[iNr]).offset() &&
                    window.scrollTo(0, $(iElem[iNr]).offset().top - 550),
                tab3_process2b()));
}
function tab3_removeAndGoToNextb() {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020() || $(iElem[iNr]).remove(),
        ++iNr < 0 || iNr >= iElem.length
            ? (tab3_scrollToBottom(),
              setTimeout(function () {
                  1 == scriptIsRunning &&
                      (isThisNewFbDesign2020()
                          ? (0 == (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')).length &&
                                getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                                (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
                            0 == iElem.length &&
                                (iElem = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                                    return (
                                        0 == $(this).find('div[role="progressbar"]').length &&
                                        $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                                        0 == $(this).parents('div[role="article"]').length
                                    );
                                })))
                          : (iElem = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                                return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
                            })),
                      iElem.length > 0 ? ((iNr = 0), tab3_process1b()) : goToNextVerificationTab3());
              }, 4e3))
            : (isThisNewFbDesign2020()
                  ? (0 == (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')).length &&
                        getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                        (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
                    0 == iElem.length &&
                        (iElem = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                            return (
                                0 == $(this).find('div[role="progressbar"]').length &&
                                $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                                0 == $(this).parents('div[role="article"]').length
                            );
                        })))
                  : (iElem = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                        return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
                    })),
              (iNr = 0),
              setTimeout(function () {
                  tab3_process1b();
              }, 500)));
}
function tab3_process2b() {
    1 == scriptIsRunning &&
        ((needToElaborateTab3 = !0),
        tab3_approve_posts_phrase_1Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_1Arr
            ) && (needToElaborateTab3 = !0)),
        needToElaborateTab3 &&
            tab3_approve_posts_phrase_2Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_2Arr
            ) || (needToElaborateTab3 = !0)),
        needToElaborateTab3 &&
            tab3_elab_posts_more_reports &&
            !isThisNewFbDesign2020() &&
            (needToElaborateTab3 = $(iElem[iNr]).find(".userContentWrapper ._1s31 .fwb").length > 2),
        isThisNewFbDesign2020()
            ? (debug && console.log("111111"),
              declinePosts
                  ? 0 ==
                        (inputs1 = $(iElem[iNr])
                            .find("div")
                            .filter(function () {
                                return (
                                    startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("delete")) &&
                                    (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                                );
                            })).length &&
                    (inputs1 = $(iElem[iNr])
                        .find("div")
                        .filter(function () {
                            return (
                                startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remove")) &&
                                (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                            );
                        }))
                  : (inputs1 = $(iElem[iNr])
                        .find("div")
                        .filter(function () {
                            return (
                                startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("keep")) &&
                                (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                            );
                        })))
            : (inputs1 = $(iElem[iNr])
                  .find("._51xa ._4jy3._51sy")
                  .filter(function () {
                      return declinePosts
                          ? $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/delete/") >= 0
                          : ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/approve/") >= 0) ||
                                ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/keep/") >= 0);
                  })),
        (declineAndBlockNowVar = !1),
        declinePosts &&
            tab3_elab_posts_block_member_rep &&
            $(iElem[iNr]).find(".uiPopover a._p._517h").length > 0 &&
            ((declineAndBlockNowVar = !0), (inputs1 = $(iElem[iNr]).find(".uiPopover a._p._517h"))),
        inputs1.length > 0 && $(inputs1[0]).is(":visible") && needToElaborateTab3
            ? ($(inputs1)[0].click(),
              declineAndBlockNowVar && !isThisNewFbDesign2020()
                  ? setTimeout(function () {
                        (inputs2 = getElem(".uiContextualLayer ._54nf ._54nc", ".hidden_elem ._54nf ._54nc").filter(
                            function () {
                                return (
                                    $(this).attr("ajaxify") &&
                                    $(this).attr("ajaxify").indexOf("/delete-content-and-block-author/") >= 0
                                );
                            }
                        )).length > 0
                            ? ($(inputs2)[0].click(), tab4_removeAndDeleteMemberConfirm(0))
                            : justClickOnOldBTNAcceptOrDelete();
                    }, 1100)
                  : (counter2++,
                    updatePopup(3),
                    TotalClicksForAllTime++,
                    clearTimeout(_timeCheckLimit),
                    (_timeCheckLimit = setTimeout(function () {
                        checkLimitationPopup(), tab4_removeInfoAboutRemovedPostb(0);
                    }, 1800)),
                    setTimeout(function () {
                        tab3_removeAndGoToNextb();
                    }, getTimeoutAfterClick3())))
            : tab3_removeAndGoToNextb());
}
function justClickOnOldBTNAcceptOrDelete() {
    (declineAndBlockNowVar = !1),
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
        isThisNewFbDesign2020()
            ? declinePosts
                ? 0 ==
                      (inputs1 = $(iElem[iNr])
                          .find("div")
                          .filter(function () {
                              return (
                                  startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("delete")) &&
                                  (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                              );
                          })).length &&
                  (inputs1 = $(iElem[iNr])
                      .find("div")
                      .filter(function () {
                          return (
                              startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remove")) &&
                              (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                          );
                      }))
                : (inputs1 = $(iElem[iNr])
                      .find("div")
                      .filter(function () {
                          return (
                              startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("keep")) &&
                              (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                          );
                      }))
            : (inputs1 = $(iElem[iNr])
                  .find("._51xa ._4jy3._51sy")
                  .filter(function () {
                      return declinePosts
                          ? $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/delete/") >= 0
                          : ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/approve/") >= 0) ||
                                ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/keep/") >= 0);
                  })),
        inputs1.length > 0 && $(inputs1[0]).is(":visible") && needToElaborateTab3
            ? ($(inputs1)[0].click(),
              counter2++,
              updatePopup(3),
              TotalClicksForAllTime++,
              clearTimeout(_timeCheckLimit),
              (_timeCheckLimit = setTimeout(function () {
                  checkLimitationPopup(), tab4_removeInfoAboutRemovedPostb(0);
              }, 1800)),
              setTimeout(function () {
                  tab3_removeAndGoToNextb();
              }, getTimeoutAfterClick3()))
            : tab3_removeAndGoToNextb();
}
function tab4_removeAndDeleteMemberConfirm(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 || isThisNewFbDesign2020()
                        ? (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 &&
                              getElem("._4t2a .uiOverlayFooter .layerConfirm")[0].click(),
                          counter2++,
                          updatePopup(3),
                          TotalClicksForAllTime++,
                          clearTimeout(_timeCheckLimit),
                          (_timeCheckLimit = setTimeout(function () {
                              checkLimitationPopup(),
                                  getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel")
                                      .length > 1 &&
                                      getElem(
                                          "._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel"
                                      )[1].click(),
                                  getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel")
                                      .length > 0 &&
                                      getElem(
                                          "._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel"
                                      )[0].click(),
                                  getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]').filter(function () {
                                      return castToLower($(this).text()) == getLocalizedPhrase("ok");
                                  }).length > 0 &&
                                      getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]')
                                          .filter(function () {
                                              return castToLower($(this).text()) == getLocalizedPhrase("ok");
                                          })[0]
                                          .click(),
                                  tab4_removeInfoAboutRemovedPostb(0);
                          }, 4e3)),
                          setTimeout(function () {
                              tab3_removeAndGoToNextb();
                          }, getTimeoutAfterClick3() + 5e3))
                        : e < 3
                          ? (e++,
                            setTimeout(function () {
                                tab4_removeAndDeleteMemberConfirm(e);
                            }, 1800))
                          : justClickOnOldBTNAcceptOrDelete());
            },
            randTwoNumbers(2600, 3200)
        );
}
function tab4_removeInfoAboutRemovedPostb(e) {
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
                            .remove());
            },
            randTwoNumbers(600, 1200)
        );
}
function runScript32c(e) {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020()
            ? ((inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')),
              0 == inputs.length &&
                  getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                  (inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
              0 == inputs.length &&
                  (inputs = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })))
            : (inputs = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        inputs.length > 0
            ? tab3_start_processc()
            : e > 2
              ? goToNextVerificationTab3()
              : (e++,
                tab3_scrollToBottom(),
                setTimeout(function () {
                    runScript32c(e);
                }, 3700)));
}
function tab3_start_processc() {
    1 == scriptIsRunning &&
        (updatePopup(3),
        isThisNewFbDesign2020()
            ? (0 == (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')).length &&
                  getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                  (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
              0 == iElem.length &&
                  (iElem = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })))
            : (iElem = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        (iNr = 0),
        tab3_process1c());
}
function tab3_process1c() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 +
                    counter2 +
                    counter3 +
                    counter4 +
                    counter6 -
                    (OLDcounter1 + OLDcounter2 + OLDcounter3 + OLDcounter4 + OLDcounter6) >=
                tab3_limit_per_run
              ? tab3_auto_restart
                  ? goToNextVerificationTab3()
                  : stopScript("We reached the limitation set in settings for this run!")
              : (randTwoNumbers(0, 100) < 40 &&
                    $(iElem[iNr]) &&
                    $(iElem[iNr]).offset() &&
                    window.scrollTo(0, $(iElem[iNr]).offset().top - 550),
                tab3_process2c()));
}
function tab3_removeAndGoToNextc() {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020() || $(iElem[iNr]).remove(),
        ++iNr < 0 || iNr >= iElem.length
            ? (tab3_scrollToBottom(),
              setTimeout(function () {
                  1 == scriptIsRunning &&
                      (isThisNewFbDesign2020()
                          ? (0 == (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')).length &&
                                getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                                (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
                            0 == iElem.length &&
                                (iElem = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                                    return (
                                        0 == $(this).find('div[role="progressbar"]').length &&
                                        $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                                        0 == $(this).parents('div[role="article"]').length
                                    );
                                })))
                          : (iElem = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                                return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
                            })),
                      iElem.length > 0 ? ((iNr = 0), tab3_process1c()) : goToNextVerificationTab3());
              }, 4e3))
            : setTimeout(function () {
                  tab3_process1c();
              }, 500));
}
function tab3_process2c() {
    1 == scriptIsRunning &&
        ((needToElaborateTab3 = !0),
        tab3_approve_posts_phrase_1Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_1Arr
            ) && (needToElaborateTab3 = !0),
            $(iElem[iNr]).find(".userContentWrapper ._1s31 .fwb").length > 0 &&
                textInArray(
                    $(iElem[iNr]).find(".userContentWrapper ._1s31 .fwb").text(),
                    tab3_approve_posts_phrase_1Arr
                ) &&
                (needToElaborateTab3 = !0)),
        needToElaborateTab3 &&
            tab3_approve_posts_phrase_2Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_2Arr
            ) || (needToElaborateTab3 = !0)),
        isThisNewFbDesign2020()
            ? declinePosts
                ? 0 ==
                      (inputs1 = $(iElem[iNr])
                          .find("div")
                          .filter(function () {
                              return (
                                  startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("delete")) &&
                                  (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                              );
                          })).length &&
                  (inputs1 = $(iElem[iNr])
                      .find("div")
                      .filter(function () {
                          return (
                              startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remove")) &&
                              (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                          );
                      }))
                : (inputs1 = $(iElem[iNr])
                      .find("div")
                      .filter(function () {
                          return (
                              startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("keep")) &&
                              (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                          );
                      }))
            : (inputs1 = $(iElem[iNr])
                  .find("._51xa ._4jy3._51sy")
                  .filter(function () {
                      return declinePosts
                          ? $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/delete/") >= 0
                          : ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/approve/") >= 0) ||
                                ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/keep/") >= 0);
                  })),
        inputs1.length > 0 && $(inputs1[0]).is(":visible") && needToElaborateTab3
            ? ($(inputs1)[0].click(),
              approvePosts
                  ? tab4_confirmApproveMemberc(0)
                  : (counter3++,
                    updatePopup(3),
                    TotalClicksForAllTime++,
                    clearTimeout(_timeCheckLimit),
                    (_timeCheckLimit = setTimeout(function () {
                        checkLimitationPopup(), tab4_removeInfoAboutRemovedPostc(0);
                    }, 1800)),
                    setTimeout(function () {
                        tab3_removeAndGoToNextc();
                    }, getTimeoutAfterClick3())))
            : tab3_removeAndGoToNextc());
}
function tab4_confirmApproveMemberc(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    (getElem("._4t2a .uiOverlayFooter .layerConfirm").not(".hidden_elem .layerConfirm").length > 0 ||
                    isThisNewFbDesign2020()
                        ? (getElem("._4t2a .uiOverlayFooter .layerConfirm").not(".hidden_elem .layerConfirm") &&
                              getElem("._4t2a .uiOverlayFooter .layerConfirm")
                                  .not(".hidden_elem .layerConfirm")[0]
                                  .click(),
                          counter3++,
                          updatePopup(3),
                          TotalClicksForAllTime++,
                          clearTimeout(_timeCheckLimit),
                          (_timeCheckLimit = setTimeout(function () {
                              checkLimitationPopup(), tab4_removeInfoAboutRemovedPostc(0);
                          }, 1800)),
                          setTimeout(function () {
                              tab3_removeAndGoToNextc();
                          }, getTimeoutAfterClick3()))
                        : e < 3
                          ? (e++,
                            setTimeout(function () {
                                tab4_confirmApproveMemberc(e);
                            }, 1800))
                          : 0 == counter5
                            ? ((counter5 = 1),
                              setTimeout(function () {
                                  tab3_start_processc();
                              }, 7e3))
                            : tab3_removeAndGoToNextc());
            },
            randTwoNumbers(1600, 2200)
        );
}
function tab4_removeInfoAboutRemovedPostc(e) {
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
                            .remove());
            },
            randTwoNumbers(600, 1200)
        );
}
function runScript32d(e) {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020()
            ? ((inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')),
              0 == inputs.length &&
                  getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                  (inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
              0 == inputs.length &&
                  (inputs = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })),
              0 == inputs.length && (inputs = getElem('div[role="main"] div.x1a2a7pz>.x78zum5.xdt5ytf')))
            : (inputs = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        inputs.length > 0
            ? tab3_start_processd()
            : e > 2
              ? goToNextVerificationTab3()
              : (e++,
                tab3_scrollToBottom(),
                setTimeout(function () {
                    runScript32d(e);
                }, 3700)));
}
function tab3_start_processd() {
    1 == scriptIsRunning &&
        (updatePopup(3),
        isThisNewFbDesign2020()
            ? (0 == (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')).length &&
                  getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                  (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
              0 == iElem.length &&
                  (iElem = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })),
              0 == iElem.length && (iElem = getElem('div[role="main"] div.x1a2a7pz>.x78zum5.xdt5ytf')))
            : (iElem = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        (iNr = 0),
        tab3_process1d());
}
function tab3_process1d() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 +
                    counter2 +
                    counter3 +
                    counter4 +
                    counter6 -
                    (OLDcounter1 + OLDcounter2 + OLDcounter3 + OLDcounter4 + OLDcounter6) >=
                tab3_limit_per_run
              ? tab3_auto_restart
                  ? goToNextVerificationTab3()
                  : stopScript("We reached the limitation set in settings for this run!")
              : (randTwoNumbers(0, 100) < 40 &&
                    $(iElem[iNr]) &&
                    $(iElem[iNr]).offset() &&
                    window.scrollTo(0, $(iElem[iNr]).offset().top - 550),
                tab3_process2d()));
}
function tab3_removeAndGoToNextd() {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020() || $(iElem[iNr]).remove(),
        ++iNr < 0 || iElem.length,
        setTimeout(function () {
            tab3_start_processd();
        }, 1500));
}
function tab3_process2d() {
    1 == scriptIsRunning &&
        ((needToElaborateTab3 = !0),
        tab3_approve_posts_phrase_1Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_1Arr
            ) && (needToElaborateTab3 = !0)),
        needToElaborateTab3 &&
            tab3_approve_posts_phrase_2Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_2Arr
            ) || (needToElaborateTab3 = !0)),
        isThisNewFbDesign2020()
            ? declinePosts
                ? 0 ==
                      (inputs1 = $(iElem[iNr])
                          .find("div")
                          .filter(function () {
                              return (
                                  startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("delete")) &&
                                  (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                              );
                          })).length &&
                  (inputs1 = $(iElem[iNr])
                      .find("div")
                      .filter(function () {
                          return (
                              startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remove")) &&
                              (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                          );
                      }))
                : (inputs1 = $(iElem[iNr])
                      .find("div")
                      .filter(function () {
                          return (
                              (startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("keep")) ||
                                  startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("ignore"))) &&
                              (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                          );
                      }))
            : (inputs1 = $(iElem[iNr])
                  .find("._51xa ._4jy3._51sy")
                  .filter(function () {
                      return declinePosts
                          ? $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/delete/") >= 0
                          : ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/approve/") >= 0) ||
                                ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/keep/") >= 0);
                  })),
        inputs1.length > 0 && needToElaborateTab3
            ? ($(inputs1)[0].click(),
              counter4++,
              updatePopup(3),
              TotalClicksForAllTime++,
              clearTimeout(_timeCheckLimit),
              (_timeCheckLimit = setTimeout(function () {
                  checkLimitationPopup(), tab4_removeInfoAboutRemovedPostd(0);
              }, 1800)),
              setTimeout(function () {
                  tab3_removeAndGoToNextd();
              }, getTimeoutAfterClick3()))
            : tab3_removeAndGoToNextd());
}
function tab4_removeInfoAboutRemovedPostd(e) {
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
                            .remove());
            },
            randTwoNumbers(600, 1200)
        );
}
function runScript32e(e) {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020()
            ? ((inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')),
              0 == inputs.length &&
                  getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                  (inputs = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
              0 == inputs.length &&
                  (inputs = getNewUIMainScrollOnly(
                      'div[role="article"],div.x1a2a7pz,.x2lah0s>.x1e56ztr,.x2lwn1j>.x1n2onr6.x1ja2u2z.x78zum5'
                  ).filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          ($(this).find('div[aria-haspopup="menu"]').length > 0 ||
                              ($(this).hasClass("x1e56ztr") && $(this).parent().hasClass("x2lah0s"))) &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })),
              0 == inputs.length &&
                  (inputs = getNewUIMainScrollOnly(
                      'div[role="article"],div.x1a2a7pz,.x2lah0s>.x1e56ztr,.x1n2onr6.x1ja2u2z.x78zum5'
                  ).filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          ($(this).find('div[aria-haspopup="menu"]').length > 0 ||
                              ($(this).hasClass("x1e56ztr") && $(this).parent().hasClass("x2lah0s"))) &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })),
              0 == inputs.length &&
                  (inputs = getNewUIMainScrollOnly("div.x1n2onr6.x1ja2u2z.x78zum5").filter(function () {
                      return (
                          $(this)
                              .find('div[role="button"][aria-label]')
                              .filter(function () {
                                  let e = $(this).attr("aria-label");
                                  return (
                                      (startsWithSafe(e, getLocalizedPhrase("delete")) ||
                                          startsWithSafe(e, getLocalizedPhrase("decline")) ||
                                          startsWithSafe(e, getLocalizedPhrase("deny"))) &&
                                      "true" !== $(this).attr("aria-disabled")
                                  );
                              }).length > 0
                      );
                  })))
            : (inputs = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        debug && console.log("We do Potential Spam, items:" + inputs.length),
        inputs.length > 0
            ? tab3_start_processe()
            : e > 2
              ? goToNextVerificationTab3()
              : (e++,
                tab3_scrollToBottom(),
                setTimeout(function () {
                    runScript32e(e);
                }, 3700)));
}
function tab3_start_processe() {
    1 == scriptIsRunning &&
        (updatePopup(3),
        isThisNewFbDesign2020()
            ? (0 == (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>.tr9rh885')).length &&
                  getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div').length > 0 &&
                  (iElem = getNewUIMainScrollOnly('div[role="main"] .sej5wr8e>div')),
              0 == iElem.length &&
                  (iElem = getNewUIMainScrollOnly(
                      'div[role="article"],div.x1a2a7pz,.x2lah0s>.x1e56ztr,.x2lwn1j>.x1n2onr6.x1ja2u2z.x78zum5'
                  ).filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          ($(this).find('div[aria-haspopup="menu"]').length > 0 ||
                              ($(this).hasClass("x1e56ztr") && $(this).parent().hasClass("x2lah0s"))) &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  })),
              0 == iElem.length &&
                  ($(document).ready(function () {
                      $(window).scrollTop($(document).height()),
                          setTimeout(function () {
                              $(window).scrollTop(0);
                          }, 1e3);
                  }),
                  (iElem = getNewUIMainScrollOnly(
                      'div[role="article"],div.x1a2a7pz,.x2lah0s>.x1e56ztr,.x1n2onr6.x1ja2u2z.x78zum5'
                  ).filter(function () {
                      return (
                          0 == $(this).find('div[role="progressbar"]').length &&
                          ($(this).find('div[aria-haspopup="menu"]').length > 0 ||
                              ($(this).hasClass("x1e56ztr") && $(this).parent().hasClass("x2lah0s"))) &&
                          0 == $(this).parents('div[role="article"]').length
                      );
                  }))),
              0 == iElem.length &&
                  (iElem = getNewUIMainScrollOnly("div.x1n2onr6.x1ja2u2z.x78zum5").filter(function () {
                      return (
                          $(this)
                              .find('div[role="button"][aria-label]')
                              .filter(function () {
                                  let e = $(this).attr("aria-label");
                                  return (
                                      (startsWithSafe(e, getLocalizedPhrase("delete")) ||
                                          startsWithSafe(e, getLocalizedPhrase("decline")) ||
                                          startsWithSafe(e, getLocalizedPhrase("deny"))) &&
                                      "true" !== $(this).attr("aria-disabled")
                                  );
                              }).length > 0
                      );
                  })),
              debug && console.log("Start2=" + iElem.length))
            : (iElem = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        (iNr = 0),
        debug && console.log("Start2=" + iElem.length),
        0 == iElem.length
            ? tab3_auto_restart
                ? goToNextVerificationTab3()
                : stopScript(
                      "No more posts are visible on this page (modification from Nov 2023, if you see posts and think this is an error - let us know!"
                  )
            : tab3_process1e());
}
function tab3_process1e() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 +
                    counter2 +
                    counter3 +
                    counter4 +
                    counter6 -
                    (OLDcounter1 + OLDcounter2 + OLDcounter3 + OLDcounter4 + OLDcounter6) >=
                tab3_limit_per_run
              ? tab3_auto_restart
                  ? goToNextVerificationTab3()
                  : stopScript("We reached the limitation set in settings for this run!")
              : (randTwoNumbers(0, 100) < 40 &&
                    $(iElem[iNr]) &&
                    $(iElem[iNr]).offset() &&
                    window.scrollTo(0, $(iElem[iNr]).offset().top - 10),
                tab3_process2e()));
}
function tab3_removeAndGoToNexte() {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020()
            ? iNr >= 0 && iNr < iElem.length
                ? setTimeout(function () {
                      debug && console.log("We do something here. Timeout is now 1sec"),
                          iElem.length > 0 ? (iNr++, tab3_process1e()) : goToNextVerificationTab3();
                  }, 1e3)
                : (debug && console.log("We do something here - go to next page!"),
                  iNr++,
                  setTimeout(function () {
                      tab3_start_processe();
                  }, 1e3))
            : $(iElem[iNr]).remove());
}
function tab3_process2e() {
    1 == scriptIsRunning &&
        ((needToElaborateTab3 = !0),
        tab3_approve_posts_phrase_1Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_1Arr
            ) && (debug && console.log("1 - This text was found! We will process!"), (needToElaborateTab3 = !0))),
        debug && console.log("qqq=" + tab3_approve_posts_phrase_2Arr.length),
        needToElaborateTab3 &&
            tab3_approve_posts_phrase_2Arr.length > 0 &&
            $(iElem[iNr]).find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                .length > 0 &&
            ((needToElaborateTab3 = !1),
            textInArray(
                $(iElem[iNr])
                    .find(".userContentWrapper .userContent,.userContentWrapper ._5pcm .fcg,.tr9rh885,span")
                    .text(),
                tab3_approve_posts_phrase_2Arr
            ) || (debug && console.log("2 - This text wasn't find! We will process!"), (needToElaborateTab3 = !0))),
        debug && console.log("mmm=" + needToElaborateTab3),
        isThisNewFbDesign2020()
            ? declinePosts
                ? 0 ==
                      (inputs1 = $(iElem[iNr])
                          .find("div")
                          .filter(function () {
                              return (
                                  (startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("delete")) ||
                                      startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("decline")) ||
                                      startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("deny"))) &&
                                  (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                              );
                          })).length &&
                  (inputs1 = $(iElem[iNr])
                      .find("div")
                      .filter(function () {
                          return (
                              startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remove")) &&
                              (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                          );
                      }))
                : (inputs1 = $(iElem[iNr])
                      .find("div")
                      .filter(function () {
                          return (
                              (startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("approve")) ||
                                  startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("publish"))) &&
                              (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                          );
                      }))
            : (inputs1 = $(iElem[iNr])
                  .find("._51xa ._4jy3._51sy")
                  .filter(function () {
                      return declinePosts
                          ? $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/delete/") >= 0
                          : ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/approve/") >= 0) ||
                                ($(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("/keep/") >= 0);
                  })),
        debug && console.log("length of the button to click=" + inputs1.length),
        debug && console.log("visib:" + $(inputs1[0]).is(":visible")),
        inputs1.length > 0 && needToElaborateTab3
            ? (debug && console.log("TEST WE CLICK THE BUTTON WE SELECT!"),
              $(inputs1)[0].click(),
              counter6++,
              updatePopup(3),
              TotalClicksForAllTime++,
              clearTimeout(_timeCheckLimit),
              (_timeCheckLimit = setTimeout(function () {
                  checkLimitationPopup(), tab4_removeInfoAboutRemovedPoste(0);
              }, 1800)),
              setTimeout(function () {
                  tab3_removeAndGoToNexte();
              }, getTimeoutAfterClick3()))
            : tab3_removeAndGoToNexte());
}
function tab4_removeInfoAboutRemovedPoste(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    (getElem("._5pcb .uiBoxGray").length > 0 && getElem("._5pcb .uiBoxGray")[0].remove(),
                    getElem(".x9f619.x1n2onr6.x1ja2u2z.x78zum5.xdt5ytf.x2lah0s.x193iq5w.xyamay9").filter(function () {
                        return $(this).find(".x1n2onr6.xh8yej3").length > 0;
                    }).length > 0 &&
                        getElem(".x9f619.x1n2onr6.x1ja2u2z.x78zum5.xdt5ytf.x2lah0s.x193iq5w.xyamay9")
                            .filter(function () {
                                return $(this).find(".x1n2onr6.xh8yej3").length > 0;
                            })[0]
                            .remove());
            },
            randTwoNumbers(600, 1200)
        );
}
function runScript5() {
    (clickButtonFromMenu = !0),
        document.location.href.indexOf("//m.facebook.com") > -1
            ? alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!")
            : verFree && !temporaryPro
              ? alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)")
              : document.location.href.indexOf("/groups/") > -1
                ? (saveQuickVars(),
                  tab3_approve_by_text || tab3_approve_by_age || tab3_decline_others
                      ? !tab3_approve_by_age || (tab3_approve_age_q >= 1900 && tab3_approve_age_q <= 2099)
                          ? (tab3_approve_by_text ||
                                tab3_approve_by_age ||
                                !tab3_decline_others ||
                                confirm(
                                    "You didn't enable any 'approve if' filter. ALL member requests will be DECLINED! Are you sure?"
                                )) &&
                            (destroyPopupInfo(), runScript51())
                          : alert(
                                "You selected approve by age option. Check the year inserted, it should be between 1900 and 2099 only!"
                            )
                      : alert("Select if you want to approve or decline new members!"))
                : alert(
                      "This script works in groups only! Open your group, go to Moderator Tools sections and open the 'Member requests' tab."
                  );
}
function runScript51() {
    createPopup(!0), (scriptIsRunning = 1), runScript52(0);
}
function runScript52(e) {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020()
            ? (inputs = getNewUIMainScrollOnly('div[role="main"] .a8nywdso.f10w8fjw.rz4wbd8a.pybr56ya'))
            : (inputs = getElem("#member_requests_pagelet ._3k4n>.uiList._4kg._6-j>li")),
        0 == inputs.length &&
            (inputs = getElem(
                'div[role="main"] .nch0832m.rj2hsocd.oxkhqvkx.s1m0hq7j,div[role="main"] .xz9dl7a.xyri2b.xsag5q8.x1c1uobl,div[role="main"] div.x1y1aw1k[role="article"]'
            )),
        inputs.length > 0
            ? tab5_start_process()
            : e > 2
              ? tab3_auto_restart &&
                (!clickButtonFromMenu ||
                    getElem("._1qkq ._4ks ._4-9.selected .mhm>a").filter(function () {
                        return $(this).attr("ajaxify") && $(this).attr("ajaxify").indexOf("queue=requests") >= 0;
                    }).length > 0 ||
                    (!clickButtonFromMenu && window.location.href.indexOf("member-requests") > 0))
                  ? (updatePopup(5), restartTab(5, tab3_auto_restart_minutes))
                  : stopScript(
                        "I don't see a list of Member requests on this page. CHECK that you run it in the correct place OR maybe Facebook made any change to this page. Please, printscreen this page and send me email: " +
                            _email
                    )
              : (e++,
                tab5_scrollToBottom(),
                setTimeout(function () {
                    runScript52(e);
                }, 3700)));
}
function tab5_scrollToBottom(e) {
    1 == scriptIsRunning &&
        (window.scrollTo(0, document.body.scrollHeight),
        setTimeout(function () {
            getElem(".uiMorePagerPrimary").length > 0 && getElem(".uiMorePagerPrimary")[0].click();
        }, 700),
        (counter3 = e + 1));
}
function tab5_start_process() {
    1 == scriptIsRunning &&
        (updatePopup(5),
        0 ==
            (iElem = isThisNewFbDesign2020()
                ? getNewUIMainScrollOnly('div[role="main"] .a8nywdso.f10w8fjw.rz4wbd8a.pybr56ya')
                : getElem("#member_requests_pagelet ._3k4n>.uiList._4kg._6-j>li")).length &&
            (iElem = getElem(
                'div[role="main"] .nch0832m.rj2hsocd.oxkhqvkx.s1m0hq7j,div[role="main"] .xz9dl7a.xyri2b.xsag5q8.x1c1uobl,div[role="main"] div.x1y1aw1k[role="article"]'
            )),
        (iNr = 0),
        tab5_process1());
}
function tab5_process1() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : (tab3_decline_others && counter1 + counter2 - (OLDcounter1 + OLDcounter2) >= tab3_limit_per_run) ||
                (!tab3_decline_others && counter1 - OLDcounter1 >= tab3_limit_per_run)
              ? tab3_auto_restart
                  ? restartTab(5, tab3_auto_restart_minutes)
                  : stopScript("We reached the limitation set in settings for this run!")
              : (randTwoNumbers(0, 100) < 40 &&
                    $(iElem[iNr]) &&
                    $(iElem[iNr]).offset() &&
                    window.scrollTo(0, $(iElem[iNr]).offset().top - 150),
                tab5_process2()));
}
function tab5_removeAndGoToNext() {
    1 == scriptIsRunning &&
        ($(iElem[iNr]).remove(),
        ++iNr < 0 || iNr >= iElem.length
            ? (tab5_scrollToBottom(),
              setTimeout(function () {
                  1 == scriptIsRunning &&
                      (0 ==
                          (iElem = isThisNewFbDesign2020()
                              ? getNewUIMainScrollOnly('div[role="main"] .a8nywdso.f10w8fjw.rz4wbd8a.pybr56ya')
                              : getElem("#member_requests_pagelet ._3k4n>.uiList._4kg._6-j>li")).length &&
                          (iElem = getElem(
                              'div[role="main"] .nch0832m.rj2hsocd.oxkhqvkx.s1m0hq7j,div[role="main"] .xz9dl7a.xyri2b.xsag5q8.x1c1uobl,div[role="main"] div.x1y1aw1k[role="article"]'
                          )),
                      iElem.length > 0
                          ? ((iNr = 0), tab5_process1())
                          : tab3_auto_restart
                            ? restartTab(5, tab3_auto_restart_minutes)
                            : stopScript("We have scanned the whole list!"));
              }, 5e3))
            : setTimeout(function () {
                  tab5_process1();
              }, 500));
}
function tab5_process2() {
    1 == scriptIsRunning &&
        (console.log("We haere"),
        (local_counter1 = 0),
        tab3_approve_by_text &&
            ("" == tab3_approve_phrases ||
                (tab3_approve_phrasesArr.length > 0 &&
                    arrayInStringFound(tab3_approve_phrasesArr, $(iElem[iNr]).find("*").text()))) &&
            (local_counter1 = 1),
        console.log(local_counter1),
        tab3_approve_by_age &&
            !isThisNewFbDesign2020() &&
            ((local_string1 = $(iElem[iNr]).find("._z_4 ._366h ._-tv>span").text()),
            tab5_year_equal_or_less(tab3_approve_age_q, local_string1)
                ? tab3_approve_by_text || (local_counter1 = 1)
                : (local_counter1 = 0)),
        console.log(local_counter1),
        0 == local_counter1 && tab3_decline_others && (local_counter1 = 2),
        1 == local_counter1
            ? (inputs1 = isThisNewFbDesign2020()
                  ? $(iElem[iNr])
                        .find("div")
                        .filter(function () {
                            return (
                                startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("approve")) &&
                                (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                            );
                        })
                  : $(iElem[iNr])
                        .find("._51xa ._4jy3._51sy")
                        .filter(function () {
                            return $(this).attr("name") && $(this).attr("name").indexOf("approve") >= 0;
                        })).length > 0
                ? ($(inputs1)[0].click(),
                  debug && console.log("APPROVED!==========================="),
                  counter1++,
                  updatePopup(5),
                  TotalClicksForAllTime++,
                  setTimeout(function () {
                      tab5_removeAndGoToNext();
                  }, getTimeoutAfterClick3()))
                : tab5_removeAndGoToNext()
            : 2 == local_counter1
              ? (inputs1 = isThisNewFbDesign2020()
                    ? $(iElem[iNr])
                          .find("div")
                          .filter(function () {
                              return (
                                  startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("decline")) &&
                                  (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                              );
                          })
                    : $(iElem[iNr])
                          .find("._51xa ._4jy3._51sy")
                          .filter(function () {
                              return $(this).attr("name") && $(this).attr("name").indexOf("decline") >= 0;
                          })).length > 0
                  ? ($(inputs1)[0].click(),
                    debug && console.log("DECLINED!==========================="),
                    counter2++,
                    updatePopup(5),
                    TotalClicksForAllTime++,
                    setTimeout(function () {
                        tab5_removeAndGoToNext();
                    }, getTimeoutAfterClick3()))
                  : tab5_removeAndGoToNext()
              : (counter2++, updatePopup(5), tab5_removeAndGoToNext()));
}
function tab5_year_equal_or_less(e, t) {
    return (
        (local_string3 = ""),
        t.indexOf("2019") >= 0 && (local_string3 = 2019),
        t.indexOf("2020") >= 0 && (local_string3 = 2020),
        t.indexOf("2021") >= 0 && (local_string3 = 2021),
        t.indexOf("2022") >= 0 && (local_string3 = 2022),
        t.indexOf("2023") >= 0 && (local_string3 = 2023),
        t.indexOf("2024") >= 0 && (local_string3 = 2024),
        t.indexOf("2025") >= 0 && (local_string3 = 2025),
        t.indexOf("2026") >= 0 && (local_string3 = 2026),
        t.indexOf("2027") >= 0 && (local_string3 = 2027),
        t.indexOf("2028") >= 0 && (local_string3 = 2028),
        t.indexOf("2029") >= 0 && (local_string3 = 2029),
        t.indexOf("2018") >= 0 && (local_string3 = 2018),
        t.indexOf("2017") >= 0 && (local_string3 = 2017),
        t.indexOf("2016") >= 0 && (local_string3 = 2016),
        t.indexOf("2015") >= 0 && (local_string3 = 2015),
        t.indexOf("2014") >= 0 && (local_string3 = 2014),
        t.indexOf("2013") >= 0 && (local_string3 = 2013),
        t.indexOf("2012") >= 0 && (local_string3 = 2012),
        t.indexOf("2011") >= 0 && (local_string3 = 2011),
        t.indexOf("2010") >= 0 && (local_string3 = 2010),
        t.indexOf("2009") >= 0 && (local_string3 = 2009),
        t.indexOf("2008") >= 0 && (local_string3 = 2008),
        t.indexOf("2007") >= 0 && (local_string3 = 2007),
        t.indexOf("2006") >= 0 && (local_string3 = 2006),
        t.indexOf("2005") >= 0 && (local_string3 = 2005),
        t.indexOf("2004") >= 0 && (local_string3 = 2004),
        t.indexOf("2003") >= 0 && (local_string3 = 2003),
        "" != local_string3 && Number(e) >= Number(local_string3)
    );
}
function runScript10() {
    (clickButtonFromMenu = !0),
        document.location.href.indexOf("//m.facebook.com") > -1
            ? alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!")
            : verFree && !temporaryPro
              ? alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)")
              : (saveQuickVars(), destroyPopupInfo(), runScript101());
}
function runScript101() {
    createPopup(), (scriptIsRunning = 1), runScript102();
}
function runScript102() {
    1 == scriptIsRunning &&
        (getElem(
            ".uiList._4kg ._2gdu ._42o8,.uiList._4kg ._2gdu ._64xy ._2gf5,._59s7 ._50f4 ._d36 ._6q6k ._6mer._kxa",
            "._59s7 ._50f4 ._d36 ._6q6k ._6mer._kx7"
        ).length > 0
            ? setTimeout(function () {
                  inviteFriendsNEW();
              }, 400)
            : stopScript(
                  "I don't see a list of users we can invite. CHECK that you run it in the correct place (see our video) OR maybe Facebook made any change to this page. Please, printscreen this page and send me email: " +
                      _email
              ));
}
function inviteFriendsNEW() {
    var e = getElem(
        ".uiList._4kg ._2gdu ._42o8._42oc,._59s7 ._50f4 ._d36 ._6q6k ._6mer._kxa",
        "._59s7 ._50f4 ._d36 ._6q6k ._6mer._kx7"
    );
    (counter1 = 0),
        e.length > 0 && counter1 < tab3_limit_per_run
            ? inviteNextForFRIENDSNEW(0, e)
            : stopScript("We have scanned the whole list!");
}
function inviteNextForFRIENDSNEW(e, t) {
    1 == scriptIsRunning &&
        (e < t.length
            ? 0 == getElem("._59s7 ._50f4 ._d36 ._6q6k ._6mer._kxa", "._59s7 ._50f4 ._d36 ._6q6k ._6mer._kx7").length ||
              (getElem("._59s7 ._50f4 ._d36 ._6q6k ._6mer._kxa", "._59s7 ._50f4 ._d36 ._6q6k ._6mer._kx7").length > 0 &&
                  counter1 < 20)
                ? counter1 < tab3_limit_per_run
                    ? (counter1++,
                      t[e].click(),
                      updatePopup(10),
                      setTimeout(function () {
                          (t = getElem(
                              ".uiList._4kg ._2gdu ._42o8._42oc,._59s7 ._50f4 ._d36 ._6q6k ._6mer._kxa",
                              "._59s7 ._50f4 ._d36 ._6q6k ._6mer._kx7"
                          )),
                              inviteNextForFRIENDSNEW(e, t);
                      }, 150))
                    : stopScript("Limit you set was reached! Now you can check the list and click on 'Invite' button.")
                : stopScript(
                      "<br><b>Temporary we select just 20 people</b> for group invite, cause if you select more, there is a Facebook bug and it does not invite anyone (you can try manually to select more than 25, and you will see that same people will be in the list).<br><b>CLICK on INVITE button now!</b><br><br><b>Report this bug to Facebook (by clicking on ? icon in the top right corner), so they will fix it faster! :)</b><br>"
                  )
            : setTimeout(function () {
                  inviteFRIENDSNEWScrollMore();
              }, 300));
}
function inviteFRIENDSNEWScrollMore() {
    getElem(
        "._4t2a ._50f4 ._15z1._3kbk,._4t2a ._64mb ._15z1._3kbk,._4t2a ._50f4 ._4bl9 ._d36",
        ".hidden_elem ._15z1._3kbk"
    ).length > 0
        ? setTimeout(function () {
              getElem(
                  "._4t2a ._50f4 ._15z1._3kbk,._4t2a ._64mb ._15z1._3kbk,._4t2a ._50f4 ._4bl9 ._d36",
                  ".hidden_elem ._15z1._3kbk"
              ).scrollTop(
                  getElem(
                      "._4t2a ._50f4 ._15z1._3kbk,._4t2a ._64mb ._15z1._3kbk,._4t2a ._50f4 ._4bl9 ._d36",
                      ".hidden_elem ._15z1._3kbk"
                  )[0].scrollHeight
              );
          }, 5)
        : stopScript(
              "ALL people (" + counter1 + ") were selected, now you can check the list and click on 'Invite' button."
          ),
        setTimeout(function () {
            (inputs = getElem(
                ".uiList._4kg ._2gdu ._42o8._42oc,._59s7 ._50f4 ._d36 ._6q6k ._6mer._kxa",
                "._59s7 ._50f4 ._d36 ._6q6k ._6mer._kx7"
            )),
                inputs.length > 0
                    ? inviteNextForFRIENDSNEW(0, inputs)
                    : stopScript(
                          "ALL people (" +
                              counter1 +
                              ") were selected, now you can check the list and click on 'Invite' button."
                      );
        }, 1800);
}
function runScript11() {
    (clickButtonFromMenu = !0),
        verFree && !temporaryPro
            ? alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)")
            : document.location.href.indexOf("/groups/") > -1
              ? (saveQuickVars(), destroyPopupInfo(), runScript111())
              : alert(
                    "This script works in groups only! Open your group and check that there are Suggested members to invite."
                );
}
function runScript111() {
    createPopup(), (scriptIsRunning = 1), runScript112();
}
function runScript112() {
    1 == scriptIsRunning &&
        (getElem(
            "._275p ._6a._6b button._51sy,._275p ._6a._6b a._51sy",
            "._275p ._6a._6b a._59pe,._275p ._6a._6b button._51sy.hidden_elem"
        ).length > 0
            ? setTimeout(function () {
                  inviteSuggestedMembersExpandFirst();
              }, 400)
            : stopScript(
                  50 == counter1
                      ? "Normally Facebook allows us to invite 50 suggested members and then hides suggestions for some time (days). Once you see them again run the script :)"
                      : "I don't see a list of suggested users we can invite. CHECK that you run it in the correct place (Facebook shows suggested users on the left side. If there is a list, maybe Facebook made any change to this page. Please, printscreen this page and send me email: " +
                            _email
              ));
}
function runScript112RestartedS() {
    createPopup(), (scriptIsRunning = 1), updatePopup(11), runScript112Restarted(0);
}
function runScript112Restarted(e) {
    1 == scriptIsRunning &&
        (getElem(
            "._275p ._6a._6b button._51sy,._275p ._6a._6b a._51sy",
            "._275p ._6a._6b a._59pe,._275p ._6a._6b button._51sy.hidden_elem"
        ).length > 0
            ? setTimeout(function () {
                  inviteSuggestedMembersExpandFirst();
              }, 400)
            : e < 2
              ? (e++,
                window.scrollTo(0, document.body.scrollHeight),
                setTimeout(function () {
                    runScript112Restarted(e);
                }, 3e3))
              : restartTab(
                    11,
                    tab3_auto_restart ? tab3_auto_restart_minutes : 70,
                    counter1 % 50 == 0
                        ? "Normally Facebook allows us to invite 50 suggested members and then hides suggestions for some hours. "
                        : "After the restart I don't see a list of suggested members. Facebook may hide them for some hours, we need to wait. "
                ));
}
function inviteSuggestedMembersExpandFirst() {
    getElem("._275p ._3-8m a", ".hidden_elem ._275p ._3-8m a,._275p .hidden_elem ._3-8m a").length > 0
        ? (getElem("._275p ._3-8m a", ".hidden_elem ._275p ._3-8m a,._275p .hidden_elem ._3-8m a")[0].click(),
          setTimeout(function () {
              inviteSuggestedMembers();
          }, 2800))
        : inviteSuggestedMembers();
}
function inviteSuggestedMembers() {
    var e = getElem(
        "._275p ._6a._6b button._51sy,._275p ._6a._6b a._51sy",
        "._275p ._6a._6b a._59pe,._275p ._6a._6b button._51sy.hidden_elem"
    );
    e.length > 0 && counter1 < tab3_limit_per_run
        ? inviteNextForSuggestedMembers(0, e)
        : stopScript("We have scanned the whole list!");
}
function inviteNextForSuggestedMembers(e, t) {
    1 == scriptIsRunning &&
        (e < t.length
            ? counter1 < tab3_limit_per_run
                ? (counter1++,
                  t[e].click(),
                  updatePopup(11),
                  e++,
                  setTimeout(function () {
                      inviteNextForSuggestedMembers(e, t);
                  }, getTimeoutAfterClick3()))
                : stopScript("Limit you set was reached! Now you can check the list and click on 'Invite' button.")
            : setTimeout(function () {
                  inviteSuggestedMembersReloadPageForMoreButtons();
              }, 300));
}
function inviteSuggestedMembersReloadPageForMoreButtons() {
    1 == scriptIsRunning &&
        (getElem(
            "._275p ._6a._6b button._51sy,._275p ._6a._6b a._51sy",
            "._275p ._6a._6b a._59pe,._275p ._6a._6b button._51sy.hidden_elem"
        ).length > 0
            ? setTimeout(function () {
                  inviteSuggestedMembersExpandFirst();
              }, 400)
            : restartTabSeconds(11, 10));
}
function runScript6() {
    (clickButtonFromMenu = !0),
        document.location.href.indexOf("//m.facebook.com") > -1
            ? alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!")
            : verFree && !temporaryPro
              ? alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)")
              : document.location.href.indexOf("/groups/") > -1
                ? (saveQuickVars(), destroyPopupInfo(), runScript61())
                : alert("This script works in groups only! Open your group, go to Discussin section to load posts.");
}
function runScript61() {
    createPopup(), (scriptIsRunning = 1), runScript62(0);
}
function runScript62(e) {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020()
            ? (inputs = getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                  return (
                      0 == $(this).find('div[role="progressbar"]').length &&
                      $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                      0 == $(this).parents('div[role="article"]').length
                  );
              }))
            : (inputs = getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                  return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
              })),
        inputs.length > 0
            ? tab6_start_process()
            : e > 2
              ? tab4_auto_restart && !clickButtonFromMenu
                  ? (updatePopup(6), restartTab(6, tab4_auto_restart_minutes))
                  : stopScript(
                        "I don't see the list of posts on this page. CHECK that you're running it in the CORRECT place and that you're NOT USING AD BLOCKER for Facebook (they change the layout). If that doesn't help, Facebook may have made a change to this page. Please take a printscreen of full page and send it to me via email: " +
                            _email
                    )
              : (e++,
                tab6_scrollToBottom(),
                setTimeout(function () {
                    runScript62(e);
                }, 3700)));
}
function tab6_scrollToBottom(e) {
    1 == scriptIsRunning &&
        (window.scrollTo(0, document.body.scrollHeight),
        setTimeout(function () {
            getElem(".uiMorePagerPrimary").length > 0 && getElem(".uiMorePagerPrimary")[0].click();
        }, 700),
        (counter2 = e + 1));
}
function tab6_start_process() {
    1 == scriptIsRunning &&
        (updatePopup(6),
        (iElem = isThisNewFbDesign2020()
            ? getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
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
        tab6_process1());
}
function tab6_process1() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 - OLDcounter1 >= tab4_limit_per_run
              ? tab4_auto_restart
                  ? restartTab(6, tab4_auto_restart_minutes)
                  : stopScript("We reached the limitation set in settings for this run!")
              : (randTwoNumbers(0, 100) < 40 &&
                    $(iElem[iNr]) &&
                    $(iElem[iNr]).offset() &&
                    window.scrollTo(0, $(iElem[iNr]).offset().top - 150),
                tab6_process2()));
}
function tab6_removeAndGoToNext() {
    1 == scriptIsRunning &&
        ($(iElem[iNr]).remove(),
        ++iNr < 0 || iNr >= iElem.length
            ? (tab6_scrollToBottom(),
              setTimeout(function () {
                  1 == scriptIsRunning &&
                      ((iElem = isThisNewFbDesign2020()
                          ? getNewUIMainScrollOnly('div[role="article"],div.x1a2a7pz').filter(function () {
                                return (
                                    0 == $(this).find('div[role="progressbar"]').length &&
                                    $(this).find('div[aria-haspopup="menu"]').length > 0 &&
                                    0 == $(this).parents('div[role="article"]').length
                                );
                            })
                          : getElem("._4-u2._4mrt._5jmm._5pat._5v3q._7cqq._4-u8").filter(function () {
                                return $(this).attr("role") && $(this).attr("role").indexOf("article") >= 0;
                            })).length > 0
                          ? ((iNr = 0), tab6_process1())
                          : tab4_auto_restart
                            ? restartTab(6, tab4_auto_restart_minutes)
                            : stopScript("We have scanned the whole list!"));
              }, 5e3))
            : setTimeout(function () {
                  tab6_process1();
              }, 500));
}
var _returnPostLikesVar = !0;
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
function tab6_process2() {
    1 == scriptIsRunning &&
        ((!tab4_posts_exclusion ||
            (tab4_posts_exclusion && postNotToIgnore(iElem[iNr], tab4_posts_exclusion_textArr))) &&
        postLikesCheckForTab4(iElem[iNr]) &&
        (inputs1 = isThisNewFbDesign2020()
            ? $(iElem[iNr])
                  .find('div[role="button"]')
                  .filter(function () {
                      return includesSafe(sLower($(this).attr("aria-label")), sLower(getLocalizedPhrase("like")));
                  })
                  .not("a div")
                  .filter(function () {
                      return includesSafe(sLower($(this).attr("aria-label")), sLower(getLocalizedPhrase("like")));
                  })
            : $(iElem[iNr])
                  .find("._18vi ._3l2t")
                  .filter(function () {
                      return $(this).attr("aria-pressed") && $(this).attr("aria-pressed").indexOf("false") >= 0;
                  })).length > 0
            ? ($(inputs1)[0].click(),
              counter1++,
              updatePopup(6),
              TotalClicksForAllTime++,
              setTimeout(function () {
                  tab6_removeAndGoToNext();
              }, getTimeoutAfterClick4()))
            : tab6_removeAndGoToNext());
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
            ? alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!")
            : verFree && !temporaryPro
              ? alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)")
              : document.location.href.indexOf("/groups/") > -1 || document.location.href.indexOf("/search/posts") > -1
                ? confirm("You are going to delete all posts from here, are you sure?") &&
                  (saveQuickVars(),
                  tab4_posts_exclusion_textArr.length > 0 &&
                      !tab4_posts_exclusion &&
                      alert(
                          "ATTENTION! You added users to ignore but didn't enable the option to actually ignore them! If you want to ignore them, stop the script and enable the checkbox!"
                      ),
                  destroyPopupInfo(),
                  runScript91())
                : alert("This script works in groups only! Open your group, go to Discussin section to load posts.");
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
                  : stopScript(
                        "I don't see the list of posts on this page. CHECK that you're running it in the CORRECT place and that you're NOT USING AD BLOCKER for Facebook (they change the layout). If that doesn't help, Facebook may have made a change to this page. Please take a printscreen of full page and send it to me via email: " +
                            _email
                    )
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 - OLDcounter1 >= tab4_limit_per_run
              ? tab4_auto_restart
                  ? restartTab(9, tab4_auto_restart_minutes)
                  : stopScript("We reached the limitation set in settings for this run!")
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
                            : stopScript("We have scanned the whole list!"));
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
function runScript7() {
    document.location.href.indexOf("//m.facebook.com") > -1
        ? alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!")
        : verFree && !temporaryPro
          ? alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)")
          : document.location.href.indexOf("/groups/") > -1
            ? (saveQuickVars(), destroyPopupInfo(), runScript71())
            : alert(
                  "This script works in groups only! Open your group, go to members sections and open the list 'Invited' where 'Add friend' buttons are located."
              );
}
function runScript71() {
    createPopup(), (scriptIsRunning = 1), runScript72();
}
function runScript72() {
    1 == scriptIsRunning &&
        ((getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]').length > 0 &&
            getElem(".FriendRequestAdd.addButton", ".FriendRequestAdd.addButton.hidden_elem").length > 0) ||
        getNewUIMainScrollOnly("div").filter(function () {
            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("addFriend"));
        }).length > 0
            ? tab7_start_process()
            : stopScript(
                  "I don't see a list of members with ADD FRIEND buttons on this page. CHECK that you run it in the correct place OR maybe Facebook made any change to this page. Please, printscreen this page and send me email: " +
                      _email
              ));
}
function tab7_start_process() {
    1 == scriptIsRunning &&
        (updatePopup(7),
        (iElem = getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]')),
        isThisNewFbDesign2020() &&
            (iElem = getNewUIMainScrollOnly("div").filter(function () {
                return (
                    startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("addFriend")) &&
                    (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                );
            })),
        (iNr = 0),
        tab7_process1());
}
function tab7_process1() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 - OLDcounter1 >= tab4_limit_per_run
              ? stopScript("We reached the limitation set in settings for this run!")
              : (randTwoNumbers(0, 100) < 40 &&
                    $(iElem[iNr]) &&
                    $(iElem[iNr]).offset() &&
                    window.scrollTo(0, $(iElem[iNr]).offset().top - 150),
                tab7_process2()));
}
function tab7_removeAndGoToNext() {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020() || $(iElem[iNr]).remove(),
        ++iNr < 0 || iNr >= iElem.length
            ? getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary").length > 0 ||
              isThisNewFbDesign2020()
                ? (getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary").length > 0 &&
                      getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary")[0].click(),
                  isThisNewFbDesign2020() && window.scrollTo(0, document.body.scrollHeight),
                  setTimeout(function () {
                      1 == scriptIsRunning &&
                          ((iElem = getElem(
                              '.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]'
                          )),
                          isThisNewFbDesign2020() &&
                              (iElem = getNewUIMainScrollOnly("div").filter(function () {
                                  return (
                                      startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("addFriend")) &&
                                      (!$(this).attr("aria-disabled") || "true" != $(this).attr("aria-disabled"))
                                  );
                              })),
                          iElem.length > 0
                              ? ((iNr = 0), tab7_process1())
                              : stopScript("We have scanned the whole list!"));
                  }, 5e3))
                : stopScript("We have scanned the whole list!")
            : setTimeout(function () {
                  tab7_process1();
              }, 500));
}
function tab7_process2() {
    1 == scriptIsRunning &&
        ((inputs1 = isThisNewFbDesign2020()
            ? $(iElem[iNr])
            : $(iElem[iNr]).find(".FriendRequestAdd.addButton").not(".FriendRequestAdd.addButton.hidden_elem")).length >
        0
            ? ($(inputs1)[0].click(),
              setTimeout(
                  function () {
                      getElem("._59s7 ._4t2a .layerConfirm").length > 0
                          ? (getElem("._59s7 ._4t2a .layerConfirm")[0].click(),
                            setTimeout(function () {
                                tab7_removeAndGoToNext();
                            }, getTimeoutAfterClick4()))
                          : isThisNewFbDesign2020() &&
                              getNewUIMainScrollOnly("div").filter(function () {
                                  return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("confirm"));
                              }).length > 0
                            ? (getNewUIMainScrollOnly("div")
                                  .filter(function () {
                                      return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("confirm"));
                                  })[0]
                                  .click(),
                              setTimeout(function () {
                                  tab7_removeAndGoToNext();
                              }, getTimeoutAfterClick4()))
                            : setTimeout(function () {
                                  tab7_removeAndGoToNext();
                              }, getTimeoutAfterClick4()),
                          counter1++,
                          updatePopup(7),
                          TotalClicksForAllTime++,
                          clearTimeout(_timeCheckLimit),
                          (_timeCheckLimit = setTimeout(function () {
                              checkLimitationPopup();
                          }, 1800));
                  },
                  randTwoNumbers(1600, 2200)
              ))
            : tab7_removeAndGoToNext());
}
function runScript8() {
    (clickButtonFromMenu = !0),
        document.location.href.indexOf("//m.facebook.com") > -1
            ? alert("This script DOESN'T work on mobile version! Run it on DESKTOP browser!")
            : verFree && !temporaryPro
              ? alert("This option is NOT available in FREE version! Visit our website to buy the paid version :)")
              : document.location.href.indexOf("/groups/") > -1
                ? (saveQuickVars(),
                  tab4_posts_exclusion_textArr.length > 0 &&
                      !tab4_posts_exclusion &&
                      alert(
                          "ATTENTION! You added users to ignore but didn't enable the option to actually ignore them! If you want to ignore them, stop the script and enable the checkbox!"
                      ),
                  destroyPopupInfo(),
                  runScript81())
                : alert(
                      "This script works in groups only! Open your group, go to members sections (BLOCKED list) and run script there."
                  );
}
function runScript81() {
    createPopup(), (scriptIsRunning = 1), runScript82();
}
function runScript82() {
    1 == scriptIsRunning &&
        (getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]').length > 0 ||
        getNewUIMainScrollOnly("div").filter(function () {
            return (
                startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unblock")) ||
                startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unban")) ||
                startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remBlock")) ||
                startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unSuspend"))
            );
        }).length > 0 ||
        getNewUIMainScrollOnly("div").filter(function () {
            return (
                startsWithSafe($(this).text(), getLocalizedPhrase("unblock")) ||
                startsWithSafe($(this).text(), getLocalizedPhrase("unban")) ||
                startsWithSafe($(this).text(), getLocalizedPhrase("remBlock")) ||
                startsWithSafe($(this).text(), getLocalizedPhrase("unSuspend"))
            );
        }).length > 0
            ? tab8_start_process()
            : tab8MembersRestartAfterReload
              ? ((tab8MembersRestartAfterReload = !1), restartTab(8, 0.4))
              : tab4_auto_restart && !clickButtonFromMenu
                ? (updatePopup(8), restartTab(8, tab4_auto_restart_minutes))
                : stopScript(
                      "I don't see a list of BLOCKED members on this page. CHECK that you run it in the correct place OR maybe Facebook made any change to this page. Please, printscreen this page and send me email: " +
                          _email
                  ));
}
function tab8_start_process() {
    1 != scriptIsRunning ||
        unblockMembersWorkingNow ||
        ((unblockMembersWorkingNow = !0),
        updatePopup(8),
        (iElem = getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]')),
        getNewUIMainScrollOnly("div").filter(function () {
            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unblock"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly("div").filter(function () {
                return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unblock"));
            })),
        getNewUIMainScrollOnly("div").filter(function () {
            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unban"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly("div").filter(function () {
                return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unban"));
            })),
        getNewUIMainScrollOnly("div").filter(function () {
            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remBlock"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly("div").filter(function () {
                return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remBlock"));
            })),
        getNewUIMainScrollOnly("div").filter(function () {
            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unSuspend"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly("div").filter(function () {
                return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unSuspend"));
            })),
        getNewUIMainScrollOnly('div[role="button"]').filter(function () {
            return startsWithSafe($(this).text(), getLocalizedPhrase("unblock"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                return startsWithSafe($(this).text(), getLocalizedPhrase("unblock"));
            })),
        getNewUIMainScrollOnly('div[role="button"]').filter(function () {
            return startsWithSafe($(this).text(), getLocalizedPhrase("unban"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                return startsWithSafe($(this).text(), getLocalizedPhrase("unban"));
            })),
        getNewUIMainScrollOnly('div[role="button"]').filter(function () {
            return startsWithSafe($(this).text(), getLocalizedPhrase("remBlock"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                return startsWithSafe($(this).text(), getLocalizedPhrase("remBlock"));
            })),
        getNewUIMainScrollOnly('div[role="button"]').filter(function () {
            return startsWithSafe($(this).text(), getLocalizedPhrase("unSuspend"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                return startsWithSafe($(this).text(), getLocalizedPhrase("unSuspend"));
            })),
        (iNr = 0),
        tab8_process1());
}
function tab8_start_processAUTORESTART(e) {
    1 != scriptIsRunning ||
        unblockMembersWorkingNow ||
        ((unblockMembersWorkingNow = !0), updatePopup(8), tab8_start_processAUTORESTART2(e));
}
function tab8_start_processAUTORESTART2(e) {
    1 == scriptIsRunning &&
        ((iElem = getElem('.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]')),
        getNewUIMainScrollOnly("div").filter(function () {
            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unblock"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly("div").filter(function () {
                return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unblock"));
            })),
        getNewUIMainScrollOnly("div").filter(function () {
            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unban"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly("div").filter(function () {
                return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unban"));
            })),
        getNewUIMainScrollOnly("div").filter(function () {
            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remBlock"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly("div").filter(function () {
                return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remBlock"));
            })),
        getNewUIMainScrollOnly("div").filter(function () {
            return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unSuspend"));
        }).length > 0 &&
            (iElem = getNewUIMainScrollOnly("div").filter(function () {
                return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unSuspend"));
            })),
        (iNr = 0),
        iElem.length > 0
            ? tab8_process1()
            : e < 7
              ? (e++,
                setTimeout(function () {
                    tab8_start_processAUTORESTART2(e);
                }, 4e3))
              : tab4_auto_restart && !clickButtonFromMenu
                ? (updatePopup(8), restartTab(8, tab4_auto_restart_minutes))
                : stopScript("I don't see more blocked memebers here."));
}
function tab8_process1() {
    1 == scriptIsRunning &&
        (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel").length > 0 &&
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
            ? stopScript("Facebook limitation popup is shown, try later!")
            : counter1 - OLDcounter1 >= tab4_limit_per_run
              ? tab4_auto_restart
                  ? restartTab(8, tab4_auto_restart_minutes)
                  : stopScript("We reached the limitation set in settings for this run!")
              : tab8_process2());
}
function tab8_removeAndGoToNext() {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020() || $(iElem[iNr]).remove(),
        ++iNr < 0 || iNr >= iElem.length
            ? getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary").length > 0 ||
              isThisNewFbDesign2020()
                ? (getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary").length > 0 &&
                      getElem(".fbProfileBrowserResult .fbProfileBrowserList .uiMorePagerPrimary")[0].click(),
                  isThisNewFbDesign2020() && window.scrollTo(0, document.body.scrollHeight),
                  setTimeout(function () {
                      1 == scriptIsRunning &&
                          ((iElem = getElem(
                              '.fbProfileBrowserResult .fbProfileBrowserList ._gse,div[role="listitem"]'
                          )),
                          getNewUIMainScrollOnly("div").filter(function () {
                              return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unblock"));
                          }).length > 0 &&
                              (iElem = getNewUIMainScrollOnly("div").filter(function () {
                                  return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unblock"));
                              })),
                          getNewUIMainScrollOnly("div").filter(function () {
                              return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unban"));
                          }).length > 0 &&
                              (iElem = getNewUIMainScrollOnly("div").filter(function () {
                                  return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unban"));
                              })),
                          getNewUIMainScrollOnly("div").filter(function () {
                              return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remBlock"));
                          }).length > 0 &&
                              (iElem = getNewUIMainScrollOnly("div").filter(function () {
                                  return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remBlock"));
                              })),
                          getNewUIMainScrollOnly("div").filter(function () {
                              return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unSuspend"));
                          }).length > 0 &&
                              (iElem = getNewUIMainScrollOnly("div").filter(function () {
                                  return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unSuspend"));
                              })),
                          iElem.length > 0
                              ? ((iNr = 0), tab8_process1())
                              : tab4_auto_restart || (tab4_auto_restart && !clickButtonFromMenu)
                                ? restartTab(8, tab4_auto_restart_minutes)
                                : stopScript("We have scanned the whole list!"));
                  }, 5e3))
                : (debug && console.log("Group unban here 1"),
                  tab4_auto_restart
                      ? restartTab(8, tab4_auto_restart_minutes)
                      : stopScript("We have scanned the whole list!"))
            : setTimeout(function () {
                  tab8_process1();
              }, 500));
}
var listenerInit,
    weNeedToClickMenu = !1;
function tab8_process2() {
    1 == scriptIsRunning &&
        ((weNeedToClickMenu = !1),
        getNewUIMainScrollOnly('div[role="button"]').filter(function () {
            return startsWithSafe($(this).text(), getLocalizedPhrase("unblock"));
        }).length > 0
            ? (inputs1 = getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                  return startsWithSafe($(this).text(), getLocalizedPhrase("unblock"));
              }))
            : getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                    return startsWithSafe($(this).text(), getLocalizedPhrase("unban"));
                }).length > 0
              ? (inputs1 = getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                    return startsWithSafe($(this).text(), getLocalizedPhrase("unban"));
                }))
              : getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                      return startsWithSafe($(this).text(), getLocalizedPhrase("remBlock"));
                  }).length > 0
                ? (inputs1 = getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                      return startsWithSafe($(this).text(), getLocalizedPhrase("remBlock"));
                  }))
                : getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                        return startsWithSafe($(this).text(), getLocalizedPhrase("unSuspend"));
                    }).length > 0
                  ? (inputs1 = getNewUIMainScrollOnly('div[role="button"]').filter(function () {
                        return startsWithSafe($(this).text(), getLocalizedPhrase("unSuspend"));
                    }))
                  : isThisNewFbDesign2020()
                    ? ((weNeedToClickMenu = !0),
                      (inputs1 = $(iElem[iNr])
                          .find("div,i")
                          .filter(function () {
                              return (
                                  startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more")) ||
                                  startsWithSafe(attrSafe(this, "aria-label"), phraseSafe("more2"))
                              );
                          })))
                    : ((weNeedToClickMenu = !0),
                      (inputs1 = $(iElem[iNr])
                          .find("._5aj7 ._4bl9 a")
                          .filter(function () {
                              return $(this).attr("href") && $(this).attr("href").indexOf("action=resend") >= 0;
                          }))),
        inputs1.length > 0
            ? ($(inputs1)[0].click(),
              setTimeout(function () {
                  weNeedToClickMenu ? tab8_chooseUnbanFromMenu(0) : tab8_confirmRemoveMember(0);
              }, 1e3))
            : local_counter1 > 10
              ? tab4_auto_restart && !clickButtonFromMenu
                  ? restartTab(8, tab4_auto_restart_minutes)
                  : stopScript("We have scanned the whole list!")
              : (local_counter1++, tab8_removeAndGoToNext()));
}
function tab8_chooseUnbanFromMenu(e) {
    1 == scriptIsRunning &&
        (isThisNewFbDesign2020() &&
            (inputs2 = getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                return (
                    startsWithSafe($(this).find("span").text(), getLocalizedPhrase("unblock")) ||
                    startsWithSafe($(this).find("span").text(), getLocalizedPhrase("unban")) ||
                    startsWithSafe($(this).find("span").text(), getLocalizedPhrase("remBlock")) ||
                    startsWithSafe($(this).find("span").text(), getLocalizedPhrase("unSuspend"))
                );
            })),
        inputs2.length > 0
            ? ($(inputs2)[0].click(),
              $(iElem[iNr]).find("._60ri>a,._4bl9 .fsl.fwb>a,span>span .nc684nl6 a").length > 0 ||
                  $(iElem[iNr])
                      .find("div a")
                      .filter(function () {
                          return (
                              $(this).attr("role") &&
                              "link" == $(this).attr("role").toLowerCase() &&
                              $(this).attr("href") &&
                              $(this).attr("href").indexOf("/user/") > -1 &&
                              0 == $(this).find("image").length
                          );
                      }).length,
              tab8_confirmRemoveMember(0))
            : e < 2 &&
                0 ==
                    getNewUIMainScrollOnly('div[role="menuitem"]').filter(function () {
                        return "remove invitation" == castToLower($(this).find("span").text());
                    }).length
              ? (e++,
                tab1_scroll_page && tab1_scroll_page_nr > 50
                    ? setTimeout(function () {
                          tab8_chooseUnbanFromMenu(e);
                      }, 2e3)
                    : tab1_scroll_page && tab1_scroll_page_nr > 40
                      ? setTimeout(function () {
                            tab8_chooseUnbanFromMenu(e);
                        }, 1e3)
                      : setTimeout(function () {
                            tab8_chooseUnbanFromMenu(e);
                        }, 800))
              : ((inputs3 = getElem(
                    ".uiContextualLayer ._54nf ._54nc ._54nh",
                    ".hidden_elem ._54nf ._54nc ._54nh"
                ).filter(function () {
                    return $(this).text() && "Reminder sent" == castToLower($(this).text());
                })),
                tab8_removeAndGoToNext(!1)));
}
function tab8_confirmRemoveMemberOLD(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0
                        ? (getElem("._4t2a .uiOverlayFooter .layerConfirm")[0].click(),
                          counter1++,
                          updatePopup(8),
                          TotalClicksForAllTime++,
                          (local_counter1 = 0),
                          clearTimeout(_timeCheckLimit),
                          (_timeCheckLimit = setTimeout(function () {
                              checkLimitationPopup();
                          }, 1800)),
                          setTimeout(function () {
                              runScript82();
                          }, getTimeoutAfterClick4()))
                        : e < 3
                          ? (e++,
                            setTimeout(function () {
                                tab8_confirmRemoveMember(e);
                            }, 1800))
                          : tab8_removeAndGoToNext());
            },
            randTwoNumbers(1600, 2200)
        );
}
function tab8_confirmRemoveMember(e) {
    1 == scriptIsRunning &&
        setTimeout(
            function () {
                1 == scriptIsRunning &&
                    (getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 ||
                    getNewUIMainScrollOnly("div").filter(function () {
                        return (
                            startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unblock")) ||
                            startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unban")) ||
                            startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remBlock")) ||
                            startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unSuspend"))
                        );
                    }).length > 0
                        ? (counter1++,
                          TotalClicksForAllTime++,
                          (local_counter1 = 0),
                          isThisNewFbDesign2020()
                              ? (getNewUIMainScrollOnly("div").filter(function () {
                                    return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unblock"));
                                }).length > 0 &&
                                    getNewUIMainScrollOnly("div")
                                        .filter(function () {
                                            return startsWithSafe(
                                                $(this).attr("aria-label"),
                                                getLocalizedPhrase("unblock")
                                            );
                                        })[0]
                                        .click(),
                                getNewUIMainScrollOnly("div").filter(function () {
                                    return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unban"));
                                }).length > 0 &&
                                    getNewUIMainScrollOnly("div")
                                        .filter(function () {
                                            return startsWithSafe(
                                                $(this).attr("aria-label"),
                                                getLocalizedPhrase("unban")
                                            );
                                        })[0]
                                        .click(),
                                getNewUIMainScrollOnly("div").filter(function () {
                                    return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("remBlock"));
                                }).length > 0 &&
                                    getNewUIMainScrollOnly("div")
                                        .filter(function () {
                                            return startsWithSafe(
                                                $(this).attr("aria-label"),
                                                getLocalizedPhrase("remBlock")
                                            );
                                        })[0]
                                        .click(),
                                getNewUIMainScrollOnly("div").filter(function () {
                                    return startsWithSafe($(this).attr("aria-label"), getLocalizedPhrase("unSuspend"));
                                }).length > 0 &&
                                    getNewUIMainScrollOnly("div")
                                        .filter(function () {
                                            return startsWithSafe(
                                                $(this).attr("aria-label"),
                                                getLocalizedPhrase("unSuspend")
                                            );
                                        })[0]
                                        .click(),
                                updatePopup(8),
                                clearTimeout(_timeCheckLimit),
                                (_timeCheckLimit = setTimeout(function () {
                                    checkLimitationPopup(), iNr++, tab8_process1();
                                }, 1800)))
                              : ((unblockMembersWorkingNow = !1),
                                api.runtime.sendMessage(
                                    {
                                        type: "removeMembers",
                                        tabID: tab_ID,
                                        timeout: getTimeoutAfterClick4(),
                                        counter1: counter1,
                                        TotalClicksForAllTime: TotalClicksForAllTime,
                                    },
                                    function (e) {
                                        getElem("._4t2a .uiOverlayFooter .layerConfirm").length > 0 &&
                                            getElem("._4t2a .uiOverlayFooter .layerConfirm")[0].click(),
                                            updatePopup(8),
                                            clearTimeout(_timeCheckLimit),
                                            (_timeCheckLimit = setTimeout(function () {
                                                checkLimitationPopup();
                                            }, 1800));
                                    }
                                )))
                        : e < 3
                          ? (e++,
                            setTimeout(function () {
                                tab8_confirmRemoveMember(e);
                            }, 1800))
                          : (getElem("._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel")
                                .length > 0 &&
                                getElem(
                                    "._4t2a .uiOverlayFooter .layerCancel,.uiLayer .uiOverlayFooter .layerCancel"
                                )[0].click(),
                            getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]').filter(function () {
                                return castToLower($(this).text()) == getLocalizedPhrase("ok");
                            }).length > 0 &&
                                getNewUIMainScrollOnly('div[role="dialog"] div[role="button"]')
                                    .filter(function () {
                                        return castToLower($(this).text()) == getLocalizedPhrase("ok");
                                    })[0]
                                    .click(),
                            tab8_removeAndGoToNext()));
            },
            randTwoNumbers(1600, 2200)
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
                        "Script will reload this page and scan it again in ~" +
                        t +
                        " minutes (at " +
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
            "undefined" != typeof forceMemberRemove && forceMemberRemove && (forceMemberRemove = !1),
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
            destroyPopup(),
            "en" != getCurrentFbLang() &&
                (e +=
                    '<br><br><span style="color:red"><b>Attention! Only English Facebook is supported. Please switch your Facebook language to English and try again, other languages may work but could be buggy!</b></span>');
        var r = new Date();
        showAlert(
            mtotalInvited > fb_limit - 2
                ? "Current time: " +
                      ("0" + r.getHours()).slice(-2) +
                      ":" +
                      ("0" + r.getMinutes()).slice(-2) +
                      ":" +
                      ("0" + r.getSeconds()).slice(-2) +
                      ".<br>" +
                      e +
                      " " +
                      api.i18n.getMessage("do_not_use_anymore")
                : "Current time: " +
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
    document.getElementsByTagName("head")[0];
    var t = document.getElementsByTagName("body")[0],
        r = document.createElement("div");
    r.setAttribute("id", "add-all-div-sw3");
    var i = "",
        n = "";
    TotalClicksForAllTime > 100 &&
        counter1 > 10 &&
        (1 == psCurRunType || 2 == psCurRunType || 10 == psCurRunType) &&
        (mtotalInvited > 40 || mtotalInvited > 10) &&
        ((i =
            "<br><br><span style='color:red;'>Other scripts for Facebook Pages: <b>invite post likers & like/comment on shared posts, like/reply on comments</b></span> etc.<br>Find more on the website (<b>FULL PACK includes ALL our projects): <a href=\"https://www.invitelikecomment.com\" target='_blank'>www.invitelikecomment.com</a></b><br>"),
        (n =
            '<a style="background-color: rgba(57, 154, 50, 0.97);" class="_42ft _42fu _42gy _42g-" href="' +
            getReviewLink() +
            '" target="_blank" id="fg_review_btn">Review us :)</a>')),
        verFree &&
            (i +=
                '<br><br><b>You are using <span style="color:green;font-weight:bold;">FREE VERSION!</span> Check our website to find other scripts we offer! You will love them :)</b>'),
        (r.innerHTML =
            '<div style="margin: 0 auto 40px;z-index: 10000;position: fixed;left: -webkit-calc(50% - 250px);top: -webkit-calc(40% - 59px);left: calc(50% - 250px);top: calc(40% - 59px);width: 500px;"><div style="border: 10px solid rgba(82, 82, 82, .7);-webkit-border-radius: 8px;">\t\t<div style="background-color: #fff;"><div><div style="padding:5px 10px;background-color: #6d84b4;border: 1px solid #3b5998;border-bottom: 0;color: #fff;font-size: 14px;font-weight: bold;">' +
            api.i18n.getMessage("after_done") +
            '</div><div style="padding:10px;border-color: #555;border-style: solid;border-width: 0 1px;">' +
            e +
            i +
            '</div><div style="border-color: #555;border-style: solid;border-width: 0 1px;border-bottom-width: 1px;"><style type="text/css">._42gy {font-size: 13px;height: 23px;line-height: 23px;}._42fu, ._42gx:focus, ._42gx:hover {text-decoration: none !important;background-repeat: no-repeat;background-size: auto;background-position: -352px -446px;background-color: #eee;border: 1px solid #999;border-bottom-color: #888;-webkit-box-shadow: 0 1px 0 rgba(0, 0, 0, .1);}._42fu {-webkit-box-sizing: content-box;color: #333;font-family: \'lucida grande\',tahoma,verdana,arial,sans-serif;font-size: 13px;font-weight: bold;height: 20px;line-height: 20px;padding: 0 6px;text-align: center;vertical-align: middle;}._42ft {cursor: pointer;display: inline-block;text-decoration: none;white-space: nowrap;}._42fu:active, ._42fu._42fs {background: #ddd;border-bottom-color: #999;-webkit-box-shadow: inset 0 1px 1px rgba(0, 0, 0, .2);}._42g- {background-repeat: no-repeat;background-size: auto;background-position: -352px -495px;background-color: #5b74a8;border-color: #29447e #29447e #1a356e;color: #fff;}._42g-:active, ._42g-._42fs {background: #4f6aa3;border-bottom-color: #29447e;}._42gy {font-size: 13px;height: 23px;line-height: 23px;}</style><div style="text-align: right;padding: 10px;background-color: #f2f2f2;border: 1px solid #ccc;border-bottom: none;border-left: none;border-right: none;" id="FBIAB">' +
            n +
            '<a class="_42ft _42fu _42gy _42g-" style="margin-left:5px;background-color: #ff00eb;color: white;" href="https://www.invitelikecomment.com/" target="_blank">' +
            api.i18n.getMessage("after_scan_comments") +
            '</a><a style="margin-left:5px;" class="_42ft _42fu _42gy" target="_blank" href="mailto:' +
            _email +
            "?subject=" +
            api.runtime.getManifest().name +
            "-" +
            api.runtime.getManifest().version +
            getCurVersType() +
            '">Email me</a><a style="margin-left:5px;" class="_42ft _42fu _42gy" href="#" target="_blank" id="FBscriptPRClose">' +
            api.i18n.getMessage("after_close") +
            "</a></div></div></div></div></div></div>"),
        t.appendChild(r),
        (timerShowNotifEnd = setTimeout(function () {
            api.runtime.sendMessage({ type: "notifENDrun:" + tab_ID }, function (e) {});
        }, 1e3 * delayBeforeNotifOtherTabSec)),
        $("#FBscriptPRClose").click(function () {
            clearTimeout(timerShowNotifEnd);
        }),
        $("#fg_review_btn").length > 0 &&
            $("#fg_review_btn").click(function () {
                api.storage.sync.set({ reviewLeft: !0 }, function () {});
            }),
        $("#add-all-div-sw3").length > 0 &&
            $("#FBscriptPRClose").click(function (e) {
                e.preventDefault();
                var t = $("#add-all-div-sw3");
                t && t[0].parentNode && t[0].parentNode.removeChild(t[0]);
            });
}
function getBrowser() {
    return api.runtime.getURL("").startsWith("moz-extension://")
        ? "Firefox"
        : api.runtime.getURL("").startsWith("edge://extension")
          ? "Edge"
          : "Chrome";
}
function getReviewLink() {
    return "Chrome" == getBrowser()
        ? "https://chrome.google.com/webstore/detail/" + api.runtime.id + "/reviews"
        : "Firefox" == getBrowser()
          ? "https://addons.mozilla.org/en-US/firefox/addon/tool-for-groups-on-facebook/"
          : "Edge" == getBrowser()
            ? "https://microsoftedge.microsoft.com/addons/detail/" + api.runtime.id
            : void 0;
}
function getCurVersType() {
    return "-" + psCurRunType;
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
function arrayInStringFound(e, t) {
    return !!e.some(function (e) {
        return e.toString().toLowerCase().length > 1 && t.toLowerCase().indexOf(e.toString().toLowerCase()) >= 0;
    });
}
function getTimeoutAfterClick1() {
    return Math.floor(Math.random() * (1e3 * p1_2 - 1e3 * p1_1 + 1)) + 1e3 * p1_1;
}
function getTimeoutAfterClick2() {
    return Math.floor(Math.random() * (1e3 * p2_2 - 1e3 * p2_1 + 1)) + 1e3 * p2_1;
}
function getTimeoutAfterClick3() {
    return Math.floor(Math.random() * (1e3 * p3_2 - 1e3 * p3_1 + 1)) + 1e3 * p3_1;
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
        "continueUnblockMembers" == e.type &&
            (debug && console.log("we receive a message      2"),
            api.runtime.sendMessage({ type: "removeMembersRestartedOK" }, function (e) {}),
            setTimeout(function () {
                scriptJustStopped
                    ? debug && console.log("we stopped it, so nothing here    2!")
                    : (e.counter1 && (counter1 = e.counter1),
                      e.TotalClicksForAllTime && (TotalClicksForAllTime = e.TotalClicksForAllTime),
                      $("#popup-information").length > 0
                          ? (debug && console.log("we have a popup already, just continue 2!"),
                            tab8_start_processAUTORESTART(0))
                          : unblockMembersWorkingNow ||
                            (debug && console.log("NO popup, restart       2!"),
                            (tab8MembersRestartAfterReload = !0),
                            runScript81(),
                            updatePopup(8)));
            }, e.timeWait)),
            "getLicVarFromBackgroundOLD" == e.code && getLicVarFromBackgroundOLD(e),
            "getLicVarFromBackgroundEMAILrestoreOLD" == e.code && getLicVarFromBackgroundEMAILrestoreOLD(e);
    });