document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('intro-video');
    const enterBtn = document.getElementById('enter-btn');

    // Show the enter button after a short delay (or you can trigger this when the video ends)
    setTimeout(() => {
        enterBtn.classList.add('visible');
    }, 3000);

    // Optional: If you want the site to automatically enter when the video finishes, uncomment this:
    // video.addEventListener('ended', () => {
    //     enterSite();
    // });

    window.enterSite = () => {
        document.getElementById('intro-overlay').style.opacity = '0';
        document.getElementById('intro-overlay').style.visibility = 'hidden';
        document.getElementById('main-content').classList.add('visible');
        document.body.style.overflow = 'auto';
        if(video) video.pause(); // Pause video to save resources
    };
});
