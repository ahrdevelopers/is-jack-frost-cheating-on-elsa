(function(){
    ClonerLog || (ClonerLog= console.log);


    window.showNextAd= function() {
        ClonerLog("window.showNextAd", arguments);
    }


    window.preroll= {
        config: {
            loaderObjectName: "preroll"
        },
        refetchAd: function(myResumeGameFunction) {
            ClonerLog("window.preroll.refetchAd", arguments);
            myResumeGameFunction && myResumeGameFunction();
            return new Promise((resolve)=> {
                resolve(true);
            });
        }
    }
})();
