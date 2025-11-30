function loadHistory() {
    $.getJSON('crud.php', { action: 'read' }, function(data) {
        let html = '';
        data.forEach(function(row) {
            html += `<div class="history-item" data-expression="${row.expression}">${row.expression} = ${row.result}</div>`;
        });
        $('#history').html(html);

        // Auto-scroll to bottom
        $('#history').scrollTop($('#history')[0].scrollHeight);
    });
}

$(document).ready(function() {

    // Live preview
    $('#expression').on('input', function() {
        let expr = $(this).val();
        let result = '';
        try { if (/^[0-9+\-*/(). ]*$/.test(expr)) result = eval(expr); }
        catch(e) { result = 'Error'; }
        $('#preview').text('Result: ' + result);
    });

    // Enter button click
    $('#calculate-btn').click(function() {
        let expr = $('#expression').val().trim();
        if (!expr) return;
        $.post('crud.php', { action: 'create', expression: expr }, function() {
            $('#expression').val('');
            $('#preview').text('Result: ');
            loadHistory();
        }, 'json');
    });

    // Keyboard Enter
    $('#expression').on('keypress', function(e) { if (e.which === 13) $('#calculate-btn').click(); });

    // Calculator buttons
    $('.calc-btn').click(function() {
        let val = $(this).data('value');
        $('#expression').val($('#expression').val() + val).trigger('input');
    });

    // Clear input
    $('#clear-input').click(function() {
        $('#expression').val('');
        $('#preview').text('Result: ');
    });

    // Backspace
    $('#backspace').click(function() {
        $('#expression').val($('#expression').val().slice(0,-1)).trigger('input');
    });

    // Toggle history
    $('#toggle-history').click(function() {
        $('#history-container').toggle();
        if ($('#history-container').is(':visible')) loadHistory();
    });

    // Delete history
    $('#delete-history').click(function() {
        $.post('crud.php', { action: 'delete' }, function() {
            $('#history').empty();
        });
    });

    // Dark/Light mode toggle
    $('#toggle-mode').click(function() {
        $('body').toggleClass('dark-mode light-mode');
    });

    // Clickable history
    $(document).on('click', '.history-item', function() {
        let expr = $(this).data('expression');
        $('#expression').val(expr).trigger('input');
    });
});
