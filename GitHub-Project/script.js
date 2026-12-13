// ========================================
// 1. GET HTML ELEMENTS
// ========================================

const usernameInput = document.getElementById("usernameInput");
const searchBtn = document.getElementById("searchBtn");

const profileAvatar = document.getElementById("profileAvatar");
const profileName = document.getElementById("profileName");
const profileUsername = document.getElementById("profileUsername");
const profileBio = document.getElementById("profileBio");
const profileLocation = document.getElementById("profileLocation");
const profileWebsite = document.getElementById("profileWebsite");
const messageBox = document.getElementById("messageBox");

const repositoryList = document.getElementById("repositoryList");

const repoCount = document.getElementById("repoCount");
const followersCount = document.getElementById("followersCount");
const followingCount = document.getElementById("followingCount");
const publicRepoCount = document.getElementById("publicRepoCount");

const accountCreated = document.getElementById("accountCreated");
const lastUpdated = document.getElementById("lastUpdated");

// Repository controls
const repoSearch = document.getElementById("repoSearch");
const languageFilter = document.getElementById("languageFilter");
const sortRepositories = document.getElementById("sortRepositories");


// Store repositories of currently searched user
let currentRepositories = [];


// ========================================
// 2. SEARCH BUTTON
// ========================================

searchBtn.addEventListener("click", async function () {
    messageBox.textContent = "🔄 Analyzing GitHub profile...";

    const username = usernameInput.value.trim();

    // Check empty input
    if (username === "") {

        alert("Please enter a username");

        return;
    }
    // ========================================
    // 3. GITHUB PROFILE API
    // ========================================
    const url =
        `http://localhost:8080/api/github/${username}`;

    try {

        const response = await fetch(url);

        console.log(
            "Profile Status:",
            response.status
        );


        // ========================================
        // 4. ERROR HANDLING
        // ========================================

        if (!response.ok) {

            const errorData = await response.json();

            console.log(
                "GitHub Error:",
                errorData.message
            );
            messageBox.textContent =
    "❌ GitHub user not found.";
           

            return;
        }


        // ========================================
        // 5. CONVERT JSON → JAVASCRIPT OBJECT
        // ========================================

        const data = await response.json();


        // ========================================
        // 6. DISPLAY PROFILE STATISTICS
        // ========================================

        repoCount.textContent =
            data.public_repos;

        followersCount.textContent =
            data.followers;

        followingCount.textContent =
            data.following;

        publicRepoCount.textContent =
            data.public_repos;

        accountCreated.textContent =
            data.created_at;

        lastUpdated.textContent =
            data.updated_at;


        // ========================================
        // 7. DISPLAY PROFILE
        // ========================================

        profileAvatar.src =
            data.avatar_url;

        profileName.textContent =
            data.name ||
            "Name not available";

        profileUsername.textContent =
            "@" + data.login;

        profileBio.textContent =
            data.bio ||
            "No bio available";

        profileLocation.textContent =
            "📍 " +
            (data.location ||
            "Location not available");
            profileWebsite.href = "https://github.com/" + data.login;
profileWebsite.textContent = "Visit GitHub Profile";
profileWebsite.target = "_blank";

        console.log(
            "GitHub Profile Data:",
            data
            
        );


        // ========================================
        // 8. GET REPOSITORIES
        // ========================================

       await getRepositories(username);
       messageBox.textContent = "";


    }

   catch (error) {

    console.log("Profile Network Error:", error);

    messageBox.textContent =
        "❌ GitHub user not found or unable to fetch data.";
}

});


// ========================================
// 9. REPOSITORIES FUNCTION
// ========================================

async function getRepositories(username) {

    const repoUrl =
        `http://localhost:8080/api/github/${username}/repos`;

    try {

        const response =
            await fetch(repoUrl);


        console.log(
            "Repository Status:",
            response.status
        );
        



        // ========================================
        // 10. REPOSITORY ERROR HANDLING
        // ========================================

        if (!response.ok) {

            const errorData =
                await response.json();

            console.log(
                "Repository Error:",
                errorData.message
            );

            return;
        }


        // ========================================
        // 11. GET REPOSITORIES DATA
        // ========================================

        const repositories =
            await response.json();


        console.log(
            "Repositories:",
            repositories
        );


        // Store repositories
        currentRepositories =
            repositories;


        // Reset controls for new user
        repoSearch.value = "";

        sortRepositories.value =
            "default";


        // ========================================
        // 12. POPULATE LANGUAGE FILTER
        // ========================================

        populateLanguageFilter(
            repositories
        );


        // ========================================
        // 13. LANGUAGE ANALYTICS
        // ========================================

        displayLanguageAnalytics(
            repositories
        );


        // ========================================
        // 14. DISPLAY REPOSITORIES
        // ========================================

        displayRepositories(
            repositories
        );

    }

    catch (error) {

        console.log(
            "Repository Network Error:",
            error.message
        );

    }

}


// ========================================
// 15. SEARCH + FILTER + SORT
// ========================================

function filterRepositories() {

    const searchText =
        repoSearch.value.toLowerCase();

    const selectedLanguage =
        languageFilter.value;

    const selectedSort =
        sortRepositories.value;


    // ========================================
    // FILTER
    // ========================================

    let filteredRepositories =
        currentRepositories.filter(
            function (repo) {

                const matchesSearch =
                    repo.name
                        .toLowerCase()
                        .includes(searchText);


                const matchesLanguage =
                    selectedLanguage === "all" ||
                    repo.language === selectedLanguage;


                return (
                    matchesSearch &&
                    matchesLanguage
                );

            }
        );


    // ========================================
    // SORT BY STARS
    // ========================================

    if (selectedSort === "stars") {

        filteredRepositories.sort(
            function (a, b) {

                return (
                    b.stargazers_count -
                    a.stargazers_count
                );

            }
        );

    }


    // ========================================
    // SORT BY FORKS
    // ========================================

    else if (selectedSort === "forks") {

        filteredRepositories.sort(
            function (a, b) {

                return (
                    b.forks_count -
                    a.forks_count
                );

            }
        );

    }


    // ========================================
    // SORT BY RECENTLY UPDATED
    // ========================================

    else if (selectedSort === "updated") {

        filteredRepositories.sort(
            function (a, b) {

                return (
                    new Date(b.updated_at) -
                    new Date(a.updated_at)
                );

            }
        );

    }


    // ========================================
    // DISPLAY FILTERED REPOSITORIES
    // ========================================

    displayRepositories(
        filteredRepositories
    );

}


// ========================================
// 16. SEARCH EVENT
// ========================================

repoSearch.addEventListener(
    "input",
    function () {

        filterRepositories();

    }
);


// ========================================
// 17. LANGUAGE FILTER EVENT
// ========================================

languageFilter.addEventListener(
    "change",
    function () {

        filterRepositories();

    }
);


// ========================================
// 18. SORT EVENT
// ========================================

sortRepositories.addEventListener(
    "change",
    function () {

        filterRepositories();

    }
);


// ========================================
// 19. POPULATE LANGUAGE FILTER
// ========================================

function populateLanguageFilter(
    repositories
) {

    languageFilter.innerHTML = `
        <option value="all">
            All Languages
        </option>
    `;


    const languages = [];


    repositories.forEach(
        function (repo) {

            if (
                repo.language &&
                !languages.includes(
                    repo.language
                )
            ) {

                languages.push(
                    repo.language
                );

            }

        }
    );


    languages.forEach(
        function (language) {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                language;

            option.textContent =
                language;


            languageFilter.appendChild(
                option
            );

        }
    );

}


// ========================================
// 20. LANGUAGE ANALYTICS
// ========================================

function displayLanguageAnalytics(
    repositories
) {

    const languageList =
        document.getElementById(
            "languageList"
        );


    languageList.innerHTML = "";


    const languageCounts = {};


    // Count repositories
    repositories.forEach(
        function (repo) {

            if (repo.language) {

                if (
                    languageCounts[
                        repo.language
                    ]
                ) {

                    languageCounts[
                        repo.language
                    ]++;

                }

                else {

                    languageCounts[
                        repo.language
                    ] = 1;

                }

            }

        }
    );


    // Total repositories with language
    const totalLanguages =
        Object.values(
            languageCounts
        ).reduce(
            function (sum, count) {

                return sum + count;

            },
            0
        );


    // No language data
    if (totalLanguages === 0) {

        languageList.innerHTML =
            "<p>No language data available.</p>";

        return;

    }


    // Create language items
    for (
        const language in languageCounts
    ) {

        const count =
            languageCounts[
                language
            ];


        const percentage =
            Math.round(
                (count / totalLanguages) *
                100
            );


        const languageItem =
            document.createElement(
                "div"
            );


        languageItem.classList.add(
            "language-item"
        );


        languageItem.innerHTML = `

            <div class="language-header">

                <span>
                    ${language}
                </span>

                <span>
                    ${count} repositories
                    (${percentage}%)
                </span>

            </div>


            <div class="language-bar">

                <div
                    class="language-progress"
                    style="width: ${percentage}%;">
                </div>

            </div>

        `;


        languageList.appendChild(
            languageItem
        );

    }

}


// ========================================
// 21. DISPLAY REPOSITORY CARDS
// ========================================

function displayRepositories(
    repositories
) {

    repositoryList.innerHTML = "";


    // No repositories
    if (
        repositories.length === 0
    ) {

        repositoryList.innerHTML = `
            <p>
                No repositories found.
            </p>
        `;

        return;

    }


    // Create repository cards
    repositories.forEach(
        function (repo) {

            const card =
                document.createElement(
                    "div"
                );


            card.classList.add(
                "repo-card"
            );


            card.innerHTML = `

                <h3>
                    📦 ${repo.name}
                </h3>


                <p>
                    ${
                        repo.description ||
                        "No description available"
                    }
                </p>


                <p>
                    💻 ${
                        repo.language ||
                        "Not specified"
                    }
                </p>


                <p>

                    ⭐ ${repo.stargazers_count}

                    &nbsp;&nbsp;

                    🍴 ${repo.forks_count}

                </p>


                <a
                    href="${repo.html_url}"
                    target="_blank">

                    🔗 View Repository

                </a>

            `;


            repositoryList.appendChild(
                card
            );

        }
    );

}