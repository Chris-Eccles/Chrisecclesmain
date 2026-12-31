/* Plays a YouTube video in the page. Nothing loads from YouTube until someone presses it;
   without this script the picture is a plain link to the video. */
document.querySelectorAll('a[data-video]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    var player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?autoplay=1&playsinline=1&rel=0';
    player.title = link.dataset.title || 'Hoardbreaker video';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.className = 'video';
    link.replaceWith(player);
    player.focus();
  });
});
