(function() {
    'use strict';

    const GITHUB_USERNAME = 'ZyadKhaled-ZK';
    const GITHUB_API = 'https://api.github.com';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Repos that are shown in the curated fallback cards or are not worth a portfolio card:
    // the profile repo itself, the site you are looking at, forks, archives and scaffolds.
    const HIDDEN_REPOS = new Set([
        'ZyadKhaled-ZK', 'portfolio', 'steam-lancache-prefill', 'GSS-test',
        'gamestore-hci-private-archive', 'Testingbruhhhhhh', 'GameStoreSystem-',
        'potato-widget-platform'
    ]);

    const API = {
        github: {
            profile: `${GITHUB_API}/users/${GITHUB_USERNAME}`,
            repos: `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
        },
        linkedin: `https://raw.githubusercontent.com/${GITHUB_USERNAME}/portfolio/main/data/linkedin.json`,
        // Open-Meteo needs no API key; coordinates for Banha, Egypt.
        weather: 'https://api.open-meteo.com/v1/forecast?latitude=30.4648&longitude=31.1848&current=temperature_2m,weather_code,wind_speed_10m&timezone=Africa%2FCairo'
    };

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function isSafeUrl(url) {
        return typeof url === 'string' && /^https?:\/\//i.test(url);
    }

    const state = {
        githubData: null,
        linkedinData: null,
        weatherData: null,
        lastUpdate: null,
        roles: [
            '.NET Backend Developer',
            'Full-Stack Developer',
            'ASP.NET Core Specialist',
            'Software Engineer',
            'AI Backend Engineer',
            'Problem Solver'
        ]
    };

    function init() {
        initTypingEffect();
        initNavbar();
        initMenuToggle();
        initScrollReveal();
        initStatsCounter();
        initSkillBars();
        initProjectFilters();
        initContactForm();
        initClock();
        fetchGithubData();
        fetchLinkedinData();
        initWeather();
    }

    function initTypingEffect() {
        const el = document.getElementById('typingRole');
        if (!el) return;
        if (prefersReducedMotion) {
            el.textContent = state.roles[0];
            return;
        }
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentRole = state.roles[roleIndex];
            if (isDeleting) {
                el.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                el.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let delay = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentRole.length) {
                delay = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % state.roles.length;
                delay = 500;
            }

            setTimeout(type, delay);
        }
        type();
    }

    function initNavbar() {
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);

            const sections = document.querySelectorAll('section[id]');
            let current = '';
            sections.forEach(s => {
                if (window.scrollY >= s.offsetTop - 120) current = s.id;
            });
            document.querySelectorAll('.nav-link').forEach(l => {
                l.classList.toggle('active', l.getAttribute('href') === '#' + current);
            });
        });
    }

    function initMenuToggle() {
        const toggle = document.getElementById('menuToggle');
        const menu = document.getElementById('navMenu');
        if (!toggle || !menu) return;

        function setMenu(open) {
            toggle.classList.toggle('active', open);
            menu.classList.toggle('active', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
        }

        toggle.addEventListener('click', () => {
            setMenu(!menu.classList.contains('active'));
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && menu.classList.contains('active')) {
                setMenu(false);
                toggle.focus();
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                setMenu(false);
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    const top = target.getBoundingClientRect().top + window.scrollY - 67;
                    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                }
            });
        });
    }

    function initScrollReveal() {
        if (prefersReducedMotion) {
            document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
            return;
        }
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = parseFloat(entry.target.dataset.delay) || 0;
                    setTimeout(() => entry.target.classList.add('visible'), delay * 1000);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    function animateStat(el, target) {
        if (!el || !Number.isFinite(target) || target < 0) return;
        el.dataset.count = String(target);
        if (el._statTimer) clearInterval(el._statTimer);
        if (prefersReducedMotion) {
            el.textContent = target.toLocaleString();
            return;
        }
        let current = 0;
        const steps = Math.max(1, Math.min(60, target));
        const inc = target / steps;
        el._statTimer = setInterval(() => {
            current += inc;
            if (current >= target) {
                el.textContent = target.toLocaleString();
                clearInterval(el._statTimer);
            } else {
                el.textContent = Math.floor(current).toLocaleString();
            }
        }, 25);
    }

    function setHeroStat(id, value) {
        const el = document.getElementById(id);
        if (el) animateStat(el, value);
    }

    function initStatsCounter() {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStat(entry.target, parseInt(entry.target.dataset.count, 10));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        document.querySelectorAll('.hero-stat-num[data-count]').forEach(s => observer.observe(s));
    }

    function initProjectFilters() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                const filter = btn.dataset.filter;
                const grid = document.getElementById('projectsGrid');
                const cards = Array.from(document.querySelectorAll('.project-card'));
                const matching = cards.filter(card => filter === 'all' || card.dataset.category === filter);

                cards.forEach(card => {
                    const show = filter === 'all' || card.dataset.category === filter;
                    if (show) {
                        card.style.display = '';
                        setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.95)';
                        setTimeout(() => card.style.display = 'none', 300);
                    }
                });

                if (grid) {
                    let empty = grid.querySelector('.projects-empty');
                    if (matching.length === 0) {
                        if (!empty) {
                            empty = document.createElement('p');
                            empty.className = 'projects-empty';
                            grid.appendChild(empty);
                        }
                        empty.textContent = 'لا توجد مشاريع في هذا التصنيف حالياً — جرّب [ALL].';
                        empty.style.display = '';
                    } else if (empty) {
                        empty.style.display = 'none';
                    }
                }
            });
        });
    }

    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const status = document.getElementById('formStatus');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
            btn.disabled = true;

            try {
                const formData = new FormData(form);
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    status.innerHTML = '<i class="fas fa-check-circle"></i> [SYSTEM] تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.';
                    status.className = 'form-status success';
                    form.reset();
                } else {
                    throw new Error('Form submission failed');
                }
            } catch (err) {
                status.innerHTML = '<i class="fas fa-exclamation-triangle"></i> [ERROR] فشل الإرسال. حاول مرة أخرى أو تواصل عبر Discord.';
                status.className = 'form-status error';
            }

            btn.innerHTML = originalText;
            btn.disabled = false;

            setTimeout(() => {
                if (status.classList.contains('error')) {
                    status.innerHTML = '';
                    status.className = 'form-status';
                }
            }, 8000);
        });
    }

    function initClock() {
        function update() {
            const now = new Date();
            const time = now.toLocaleTimeString('en-US', { hour12: false });
            const el = document.getElementById('navTime');
            if (el) el.textContent = time;
        }
        update();
        setInterval(update, 1000);
    }

    // ===== LINKEDIN DATA FROM API =====
    async function fetchLinkedinData() {
        try {
            const res = await fetch(API.linkedin);
            if (res.ok) {
                state.linkedinData = await res.json();
                updateLinkedinUI(state.linkedinData);
                return;
            }
        } catch (err) {}

        try {
            const res = await fetch('data/linkedin.json');
            if (res.ok) {
                state.linkedinData = await res.json();
                updateLinkedinUI(state.linkedinData);
            }
        } catch (err) {
            console.log('[CYBER] LinkedIn data unavailable');
        }
    }

    function updateLinkedinUI(data) {
        const li = data && data.linkedin;
        if (!li) return;

        if (Array.isArray(li.experience)) renderTimeline(li.experience);
        if (Array.isArray(li.certifications)) {
            renderCertifications(li.certifications);
            setHeroStat('statCerts', li.certifications.length);
        }
        if (Array.isArray(li.skills)) renderSkills(li.skills);
        if (li.profile && Number.isFinite(li.profile.followers)) {
            setHeroStat('statFollowers', li.profile.followers);
        }
    }

    function formatDate(dateStr) {
        if (!dateStr) return null;
        const months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
        const [y, m] = dateStr.split('-');
        return `${months[parseInt(m) - 1]} ${y}`;
    }

    function renderTimeline(experience) {
        const container = document.getElementById('timelineContainer');
        if (!container) return;
        container.innerHTML = '';

        const sorted = [...experience].sort((a, b) => {
            if (a.current && !b.current) return -1;
            if (!a.current && b.current) return 1;
            return b.startDate.localeCompare(a.startDate);
        });

        sorted.forEach((exp, i) => {
            const startStr = formatDate(exp.startDate) || '';
            const endStr = exp.current ? 'الحالي' : (formatDate(exp.endDate) || '');
            const item = document.createElement('div');
            item.className = 'timeline-item reveal';
            item.dataset.delay = String(0.05 + i * 0.05);
            item.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-card">
                    <div class="timeline-header">
                        <span class="timeline-date">${escapeHtml(startStr)} - ${escapeHtml(endStr)}</span>
                        ${exp.current ? '<span class="timeline-badge current">CURRENT</span>' : ''}
                    </div>
                    <h3 dir="auto">${escapeHtml(exp.title)}</h3>
                    <h4 dir="auto">${escapeHtml(exp.company)}</h4>
                    <p dir="auto">${escapeHtml(exp.description)}</p>
                    <div class="timeline-tags">
                        ${(exp.skills || []).map(s => `<span class="tag">${escapeHtml(s)}</span>`).join('')}
                    </div>
                </div>
            `;
            container.appendChild(item);
        });

        setTimeout(() => initScrollReveal(), 50);
    }

    function renderCertifications(certifications) {
        const container = document.getElementById('certsContainer');
        if (!container) return;
        container.innerHTML = '';

        certifications.forEach((cert, i) => {
            const card = document.createElement('div');
            card.className = 'cert-card reveal';
            card.dataset.delay = String(0.1 + i * 0.05);
            card.innerHTML = `
                <div class="cert-icon">&#127942;</div>
                <h4 dir="auto">${escapeHtml(cert.title)}</h4>
                <p dir="auto">${escapeHtml(cert.issuer)}</p>
                <span class="cert-date">${escapeHtml(formatDate(cert.date) || '')}</span>
                ${isSafeUrl(cert.verifyUrl) ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener" class="cert-link">Verify &#8594;</a>` : ''}
            `;
            container.appendChild(card);
        });

        setTimeout(() => initScrollReveal(), 50);
    }

    function renderSkills(skills) {
        const container = document.getElementById('skillsContainer');
        if (!container) return;
        container.innerHTML = '';

        const devicons = {
            'C# / .NET 8': 'devicon-csharp-plain',
            'JavaScript (ES6+)': 'devicon-javascript-plain',
            'HTML5 & CSS3': 'devicon-html5-plain',
            'SQL Server': 'devicon-microsoftsqlserver-plain',
            'Python': 'devicon-python-plain',
            'C++': 'devicon-cplusplus-plain',
            'Docker': 'devicon-docker-plain',
            'Git & GitHub': 'devicon-git-plain'
        };

        skills.forEach((skill, i) => {
            const iconClass = devicons[skill.name] || 'fas fa-code';
            const level = Math.max(0, Math.min(100, parseInt(skill.level, 10) || 0));
            const card = document.createElement('div');
            card.className = 'skill-card reveal';
            card.dataset.delay = String(0.1 + i * 0.05);
            card.innerHTML = `
                <div class="skill-icon-wrap"><i class="${iconClass} skill-devicon"></i></div>
                <h3>${escapeHtml(skill.name)}</h3>
                <p>${escapeHtml(getSkillDesc(skill.name))}</p>
                <div class="skill-bar-wrap" role="progressbar" aria-label="${escapeHtml(skill.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level}"><div class="skill-bar" data-level="${level}"><div class="skill-bar-glow"></div></div></div>
                <span class="skill-level-text">${level}%</span>
            `;
            container.appendChild(card);
        });

        setTimeout(() => initSkillBars(), 50);
    }

    function getSkillDesc(name) {
        const descs = {
            'C# / .NET 8': 'Backend Development مع ASP.NET Core و Entity Framework',
            'JavaScript (ES6+)': 'برمجة تفاعلية والتعامل مع DOM وميزات JavaScript الحديثة',
            'HTML5 & CSS3': 'إنشاء بنية دلالية وتصاميم متجاوبة مع أحدث معايير الويب',
            'SQL Server': 'تصميم وإدارة قواعد البيانات وكتابة الاستعلامات المعقدة',
            'Python': 'البرمجة السريعة والأتمتة وتحليل البيانات',
            'C++': 'البرمجة منخفضة المستوى وفهم هياكل البيانات والخوارزميات',
            'Docker': 'حاويات التطوير والنشر المبسط',
            'Git & GitHub': 'إدارة الإصدارات والتعاون في المشاريع البرمجية'
        };
        return descs[name] || name;
    }

    function initSkillBars() {
        if (prefersReducedMotion) {
            document.querySelectorAll('.skill-bar').forEach(bar => { bar.style.width = bar.dataset.level + '%'; });
            return;
        }
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    setTimeout(() => { bar.style.width = bar.dataset.level + '%'; }, 300);
                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.3 });
        document.querySelectorAll('.skill-bar').forEach(b => observer.observe(b));
    }

    // ===== GITHUB DATA FROM API =====
    async function fetchGithubData() {
        try {
            const [profileRes, reposRes] = await Promise.all([
                fetch(API.github.profile),
                fetch(API.github.repos)
            ]);

            if (profileRes.ok) {
                state.githubData = await profileRes.json();
                updateGithubUI(state.githubData);
            }
            if (reposRes.ok) {
                const repos = await reposRes.json();
                updateReposUI(repos);
            }
            state.lastUpdate = new Date();
        } catch (err) {
            console.log('[CYBER] GitHub API offline, using cached data');
        }
    }

    function updateGithubUI(data) {
        const bioEl = document.getElementById('githubBio');
        const reposEl = document.getElementById('githubRepos');
        const followersEl = document.getElementById('githubFollowers');
        const followingEl = document.getElementById('githubFollowing');

        if (bioEl && data.bio) bioEl.textContent = data.bio;
        if (reposEl) reposEl.textContent = data.public_repos || 9;
        const avatarEl = document.querySelector('.github-avatar');
        if (avatarEl && isSafeUrl(data.avatar_url)) avatarEl.src = data.avatar_url;
        if (followersEl) followersEl.textContent = data.followers || 1;
        if (followingEl) followingEl.textContent = data.following || 0;
    }

    function updateReposUI(repos) {
        const grid = document.getElementById('projectsGrid');
        if (!grid) return;

        const visible = (Array.isArray(repos) ? repos : [])
            .filter(repo => repo && !repo.fork && !HIDDEN_REPOS.has(repo.name) && repo.name !== GITHUB_USERNAME);

        // If the API returns nothing useful, keep the curated fallback cards already in the page.
        if (!visible.length) return;

        const langColors = {
            'C#': '#178600', 'JavaScript': '#f1e05a', 'HTML': '#e34c26',
            'Python': '#3572A5', 'C++': '#f34b7d', 'CSS': '#2f74c0',
            'TypeScript': '#2b7489'
        };

        grid.innerHTML = '';
        visible.forEach((repo, i) => {
            const langColor = langColors[repo.language] || '#8b8b8b';
            const topics = Array.isArray(repo.topics) ? repo.topics : [];
            const stars = Number(repo.stargazers_count) || 0;
            const forks = Number(repo.forks_count) || 0;
            const home = isSafeUrl(repo.homepage) ? repo.homepage : '';
            const card = document.createElement('div');
            card.className = 'project-card reveal';
            card.dataset.category = getCategory(repo);
            card.dataset.delay = String(0.05 + Math.min(i, 14) * 0.03);
            card.innerHTML = `
                <div class="project-header">
                    <div class="project-status-bar">
                        ${repo.language ? `<span class="project-lang-dot" style="background:${langColor}"></span><span class="project-lang">${escapeHtml(repo.language)}</span>` : ''}
                        <span class="project-stars">&#9733; ${stars}</span>
                        <span class="project-forks">&#9741; ${forks}</span>
                    </div>
                    <h3 dir="auto">${escapeHtml(repo.name)}</h3>
                    <p class="project-desc" dir="auto">${escapeHtml(repo.description || 'بدون وصف')}</p>
                    ${topics.length > 0 ? `
                        <div class="project-tech-tags">
                            ${topics.slice(0, 6).map(t => `<span class="ptag">${escapeHtml(t)}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
                <div class="project-actions">
                    <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener" class="project-btn">Code &#8594;</a>
                    ${home ? `<a href="${escapeHtml(home)}" target="_blank" rel="noopener" class="project-btn primary">Live Demo &#8594;</a>` : ''}
                </div>
            `;
            grid.appendChild(card);
        });

        setHeroStat('statProjects', visible.length);
        setTimeout(() => initScrollReveal(), 100);
    }

    function getCategory(repo) {
        const topics = Array.isArray(repo.topics) ? repo.topics : [];
        const parts = [String(repo.name || ''), String(repo.description || ''), String(repo.language || ''), ...topics.map(String)];
        const tokens = new Set(parts.join(' ').toLowerCase().split(/[^a-z0-9#+.]+/).filter(Boolean));
        const has = (...words) => words.some(w => tokens.has(w));

        if (has('cli', 'tool', 'scraper', 'bot', 'automation', 'watch', 'watcher', 'utility', 'fuzzer', 'analyzer', 'impact')) return 'tool';
        if (has('hci', 'heuristic', 'usability', 'design', 'frontend')) return 'frontend';
        // A game store is a store (backend) first; only real games land in the GAME tab.
        if (has('store', 'ecommerce', 'shop')) return 'backend';
        if (has('pixel', 'rpg', 'game', 'gaming', 'unity')) return 'game';
        if (has('blazor', 'wasm', 'webassembly', '3d', 'transform', 'canvas', 'html', 'css', 'ui', 'portfolio')) return 'frontend';
        if (has('api', 'backend', 'server', 'flask', 'asp.net', 'dotnet', '.net', 'database', 'rest', 'sql', 'portal', 'auth')) return 'backend';
        return 'tool';
    }

    // ===== WEATHER (Open-Meteo, no API key) =====
    const WEATHER_CODES = {
        clear: { icon: '☀', text: 'صافٍ' },
        partly: { icon: '⛅', text: 'غائم جزئياً' },
        cloudy: { icon: '☁', text: 'غائم' },
        fog: { icon: '🌫', text: 'ضباب' },
        drizzle: { icon: '🌦', text: 'رذاذ' },
        rain: { icon: '🌧', text: 'مطر' },
        snow: { icon: '❄', text: 'ثلج' },
        storm: { icon: '⛈', text: 'عواصف رعدية' }
    };

    function describeWeather(code) {
        if (code === 0) return WEATHER_CODES.clear;
        if (code === 1 || code === 2) return WEATHER_CODES.partly;
        if (code === 3) return WEATHER_CODES.cloudy;
        if (code === 45 || code === 48) return WEATHER_CODES.fog;
        if (code >= 51 && code <= 57) return WEATHER_CODES.drizzle;
        if (code >= 61 && code <= 67) return WEATHER_CODES.rain;
        if (code >= 71 && code <= 77) return WEATHER_CODES.snow;
        if (code >= 80 && code <= 82) return WEATHER_CODES.rain;
        if (code === 85 || code === 86) return WEATHER_CODES.snow;
        if (code >= 95) return WEATHER_CODES.storm;
        return WEATHER_CODES.cloudy;
    }

    function setWeatherUnavailable() {
        const tempEl = document.getElementById('weatherTemp');
        const descEl = document.getElementById('weatherDesc');
        const locEl = document.getElementById('weatherLoc');
        if (tempEl) tempEl.textContent = '--°C';
        if (descEl) descEl.textContent = 'الطقس غير متاح الآن';
        if (locEl) locEl.textContent = 'بنها، مصر';
    }

    async function initWeather() {
        try {
            const res = await fetch(API.weather);
            if (!res.ok) throw new Error('weather ' + res.status);
            state.weatherData = await res.json();
            updateWeatherUI(state.weatherData);
        } catch (err) {
            setWeatherUnavailable();
        }
    }

    function updateWeatherUI(data) {
        const current = data && data.current;
        if (!current || !Number.isFinite(current.temperature_2m)) {
            setWeatherUnavailable();
            return;
        }
        const tempEl = document.getElementById('weatherTemp');
        const descEl = document.getElementById('weatherDesc');
        const iconEl = document.getElementById('weatherIcon');
        const locEl = document.getElementById('weatherLoc');
        const condition = describeWeather(Number(current.weather_code));

        if (tempEl) tempEl.textContent = `${Math.round(current.temperature_2m)}°C`;
        if (descEl) {
            const wind = Number.isFinite(current.wind_speed_10m)
                ? ` · رياح ${Math.round(current.wind_speed_10m)} كم/س` : '';
            descEl.textContent = `${condition.text}${wind}`;
        }
        if (iconEl) iconEl.textContent = condition.icon;
        if (locEl) locEl.textContent = 'بنها، مصر';
    }

    document.addEventListener('DOMContentLoaded', init);
})();
