/* Extracted from Prism-ClinioSphere-EMR-WhatsApp-Final.html (UIFIX5-20261214). Load order/position unchanged. */
        (function () {
            // Keep screen-level toasts and notification drawers directly under body so #app-root hiding/overflow never conceals them.
            window.promoteTopLayerOverlays = function () {
                if (!document.body) return;
                ['toast-container', 'notif-panel-backdrop', 'notif-panel'].forEach(function (id) {
                    var el = document.getElementById(id);
                    if (el && el.parentElement !== document.body) {
                        document.body.appendChild(el);
                    }
                });
            };
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', window.promoteTopLayerOverlays);
            } else {
                window.promoteTopLayerOverlays();
            }
        })();
    
