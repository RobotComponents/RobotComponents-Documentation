require(['gitbook', 'jQuery'], function (gitbook, $) {
    var CHAPTER = '.chapter';

    function expand($c) { $c.addClass('expanded'); }
    function collapse($c) { $c.removeClass('expanded'); }

    function init() {
        // Accordion: collapse everything first, then expand only the active
        // chapter and its ancestors (never its children).
        $(CHAPTER).removeClass('expanded');
        var active = $(CHAPTER + '.active');
        expand(active);
        active.parents(CHAPTER).each(function () { expand($(this)); });

        // Add the fold/unfold arrow (>) trigger to every chapter that has children.
        // The click handler is bound DIRECTLY on the trigger (target phase) and
        // stops propagation, so the theme's delegated navigation handler on
        // document never fires: clicking the arrow only toggles, never navigates.
        $(CHAPTER).has('ul').children('a').each(function () {
            var a = $(this);
            var trg = a.children('.exc-trigger');
            if (!trg.length) {
                a.append('<i class="exc-trigger fa fa-angle-right"></i>');
                trg = a.children('.exc-trigger');
            }
            trg.off('click.trg').on('click.trg', function (e) {
                e.preventDefault();
                e.stopPropagation();
                var li = $(this).closest(CHAPTER);
                if (li.hasClass('expanded')) { collapse(li); } else { expand(li); }
            });
        });

        // Clicking a chapter title with children: unfold just that chapter and
        // fold its siblings (accordion per level). Navigation to the chapter's
        // index page is NOT prevented, so the page still opens.
        $(CHAPTER).has('ul').children('a').off('click.acc').on('click.acc', function () {
            var li = $(this).parent(CHAPTER);
            var wasExpanded = li.hasClass('expanded');
            li.siblings(CHAPTER).each(function () {
                collapse($(this));
                $(this).find(CHAPTER).each(function () { collapse($(this)); });
            });
            if (wasExpanded) { collapse(li); } else { expand(li); }
        });
    }

    gitbook.events.bind('page.change', function () {
        init();
    });
});
