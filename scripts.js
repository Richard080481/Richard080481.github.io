async function fetchLatestCommit() {
    const repoOwner = "Richard080481"; // Replace with your GitHub username
    const repoName = "Richard080481.github.io"; // Replace with your GitHub repo name
    const apiUrl = `https://api.github.com/repos/${repoOwner}/${repoName}/commits`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error("Failed to fetch commit data.");
        }
        const commits = await response.json();
        const latestCommitDate = commits[0].commit.author.date;

        // Format the date in Taiwan Time (UTC+8) without Chinese AM/PM
        const date = new Date(latestCommitDate);
        const formattedDate = date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            timeZone: "America/Los_Angeles"
        }) + " " + date.toLocaleTimeString("en-US", {
            hour12: false, // 24-hour format
            timeZone: "America/Los_Angeles"
        });

        // Update the target paragraph
        document.getElementById("last-updated").innerText = `Last updated on: ${formattedDate}`;
    } catch (error) {
        console.error("Error fetching commit data:", error);
    }
}

// Fetch the latest commit when the page loads
fetchLatestCommit();

// Attach offscreen video sources only when they approach the viewport.
function initializeLazyVideos() {
    const videos = Array.from(document.querySelectorAll('video')).filter((video) =>
        video.querySelector('source[data-src]')
    );
    const loadVideo = (video) => {
        video.querySelectorAll('source[data-src]').forEach((source) => {
            source.src = source.dataset.src;
            source.removeAttribute('data-src');
        });
        video.load();
    };

    if (!('IntersectionObserver' in window)) {
        videos.forEach(loadVideo);
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                observer.unobserve(entry.target);
                loadVideo(entry.target);
            }
        });
    }, { rootMargin: '300px' });

    videos.forEach((video) => observer.observe(video));
}

initializeLazyVideos();
