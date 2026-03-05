// ===== DOM ELEMENTS =====
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const progressBar = document.getElementById('progressBar');
const contactForm = document.getElementById('contactForm');
const modal = document.getElementById('projectModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalTech = document.getElementById('modalTech');
const modalDate = document.getElementById('modalDate');
const modalDemo = document.getElementById('modalDemo');
const modalCode = document.getElementById('modalCode');
const closeModal = document.querySelector('.close-modal');
const backToTop = document.getElementById('backToTop');
const themeToggle = document.getElementById('themeToggle');
const loader = document.getElementById('loader');
const loaderBar = document.getElementById('loaderBar');
const loaderPercent = document.getElementById('loaderPercent');

// Filter elements
const filterToggle = document.getElementById('filterToggle');
const filterBody = document.getElementById('filterBody');
const categoryBtns = document.querySelectorAll('.filter-option:not(.date-option)');
const dateBtns = document.querySelectorAll('.date-option');
const searchInput = document.getElementById('projectSearch');
const clearSearch = document.getElementById('clearSearch');
const sortSelect = document.getElementById('sortProjects');
const filterTags = document.getElementById('filterTags');
const clearAllBtn = document.getElementById('clearAllFilters');
const resetBtn = document.getElementById('resetFilters');
const quickReset = document.getElementById('quickReset');
const resultsCount = document.getElementById('resultsCount');
const viewBtns = document.querySelectorAll('.view-btn');
const projectsGrid = document.getElementById('projectsGrid');

// Tab elements
const tabBtns = document.querySelectorAll('.tab-btn');
const skillsGrids = document.querySelectorAll('.skills-grid');

// WhatsApp elements
const whatsappNumber = '212620358477'; // Your WhatsApp number
const whatsappCheckbox = document.getElementById('whatsappContact');
const floatingWhatsapp = document.getElementById('floatingWhatsapp');
const templateBtns = document.querySelectorAll('.template-btn');

// ===== LOADER =====
window.addEventListener('load', () => {
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 500);
        }
        loaderBar.style.width = progress + '%';
        if (loaderPercent) {
            loaderPercent.textContent = Math.floor(progress) + '%';
        }
    }, 200);
    
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-in-out'
    });
    
    // Initialize Swiper
    new Swiper('.testimonialsSwiper', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        effect: 'slide',
        speed: 1000,
    });
});

// ===== CUSTOM CURSOR =====
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (cursor && cursorFollower && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
        cursorFollower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
    });
    
    // Hover effects
    document.querySelectorAll('a, button, .project-card, .btn, .social-link, .template-btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform += ' scale(1.5)';
            cursorFollower.style.transform += ' scale(1.5)';
            cursorFollower.style.borderColor = 'var(--pink)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = cursor.style.transform.replace(' scale(1.5)', '');
            cursorFollower.style.transform = cursorFollower.style.transform.replace(' scale(1.5)', '');
            cursorFollower.style.borderColor = 'var(--primary)';
        });
    });
}

// ===== THEME TOGGLE =====
if (themeToggle) {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeToggle.querySelector('i').className = 'fas fa-sun';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('light-theme')) {
            icon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        } else {
            icon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// ===== MOBILE MENU =====
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== BACK TO TOP =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== FILTER TOGGLE =====
if (filterToggle) {
    // Set initial state
    if (window.innerWidth > 768) {
        filterBody.style.display = 'block';
    } else {
        filterBody.style.display = 'none';
    }
    
    filterToggle.addEventListener('click', () => {
        filterToggle.classList.toggle('active');
        if (filterBody.style.display === 'none' || !filterBody.style.display) {
            filterBody.style.display = 'block';
        } else {
            filterBody.style.display = 'none';
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            filterBody.style.display = 'block';
        } else {
            filterBody.style.display = 'none';
            filterToggle.classList.remove('active');
        }
    });
}

// ===== SCROLL PROGRESS =====
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
    
    // Active link
    let current = '';
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (winScroll >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== TYPING ANIMATION =====
const typedText = document.getElementById('typed-text');
if (typedText) {
    const texts = ['Creative Developer', 'Human Behavior Analyst', 'UX Psychologist', '3D Animator'];
    let index = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeEffect() {
        const currentText = texts[index];
        
        if (isDeleting) {
            typedText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            index = (index + 1) % texts.length;
            setTimeout(typeEffect, 500);
        } else {
            setTimeout(typeEffect, isDeleting ? 50 : 100);
        }
    }
    
    typeEffect();
}

// ===== SKILLS TABS =====
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        skillsGrids.forEach(grid => grid.classList.remove('active'));
        const tabId = btn.dataset.tab;
        document.getElementById(`${tabId}-skills`).classList.add('active');
    });
});

// ===== THREE.JS BACKGROUND =====
const initThreeJS = () => {
    try {
        if (!THREE) return;
        
        const canvas = document.getElementById('heroCanvas');
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        camera.position.z = 5;
        
        // Create floating shapes
        const shapes = [];
        const colors = [0xff4c00, 0x00c9ff, 0x7700ff, 0xff0080, 0x25D366];
        const geometries = [
            new THREE.BoxGeometry(0.2, 0.2, 0.2),
            new THREE.SphereGeometry(0.15, 16, 16),
            new THREE.TorusGeometry(0.15, 0.05, 16, 32),
            new THREE.IcosahedronGeometry(0.15),
            new THREE.OctahedronGeometry(0.15)
        ];
        
        for (let i = 0; i < 25; i++) {
            const geometry = geometries[Math.floor(Math.random() * geometries.length)];
            const material = new THREE.MeshStandardMaterial({ 
                color: colors[Math.floor(Math.random() * colors.length)],
                emissive: 0x331100,
                roughness: 0.3,
                metalness: 0.1
            });
            const shape = new THREE.Mesh(geometry, material);
            
            shape.position.x = (Math.random() - 0.5) * 12;
            shape.position.y = (Math.random() - 0.5) * 12;
            shape.position.z = (Math.random() - 0.5) * 8;
            
            shape.userData = { 
                speedX: (Math.random() - 0.5) * 0.02,
                speedY: (Math.random() - 0.5) * 0.02,
                speedZ: (Math.random() - 0.5) * 0.02,
                rotationSpeed: (Math.random() * 0.02)
            };
            
            scene.add(shape);
            shapes.push(shape);
        }
        
        const light1 = new THREE.PointLight(0xff4c00, 1);
        light1.position.set(2, 2, 5);
        scene.add(light1);
        
        const light2 = new THREE.PointLight(0x00c9ff, 1);
        light2.position.set(-2, -2, 5);
        scene.add(light2);
        
        const ambientLight = new THREE.AmbientLight(0x404040);
        scene.add(ambientLight);
        
        function animate() {
            requestAnimationFrame(animate);
            
            shapes.forEach(shape => {
                shape.rotation.x += shape.userData.rotationSpeed;
                shape.rotation.y += shape.userData.rotationSpeed;
                shape.rotation.z += shape.userData.rotationSpeed;
                
                shape.position.x += shape.userData.speedX;
                shape.position.y += shape.userData.speedY;
                shape.position.z += shape.userData.speedZ;
                
                // Boundary check with bounce
                if (Math.abs(shape.position.x) > 6) shape.userData.speedX *= -1;
                if (Math.abs(shape.position.y) > 6) shape.userData.speedY *= -1;
                if (Math.abs(shape.position.z) > 4) shape.userData.speedZ *= -1;
            });
            
            renderer.render(scene, camera);
        }
        
        animate();
        
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
        
    } catch (error) {
        console.log('Three.js unavailable');
    }
};

setTimeout(initThreeJS, 1000);

// ===== PROJECTS DATA =====
const projects = [
    {
        id: 1,
        title: 'Analytics Dashboard',
        description: 'Real-time analytics platform with psychological insights and behavioral tracking. Features interactive charts, user journey mapping, and predictive analytics.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
        tech: ['React', 'D3.js', 'Node.js', 'MongoDB', 'Socket.io'],
        category: 'frontend',
        date: '2026-03-15',
        demo: '#',
        code: '#'
    },
    {
        id: 2,
        title: 'E-commerce Platform',
        description: 'AI-powered shopping experience with behavioral psychology integration. Includes personalized recommendations and cart optimization.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
        tech: ['Vue.js', 'Python', 'PostgreSQL', 'TensorFlow', 'Redis'],
        category: 'fullstack',
        date: '2026-01-20',
        demo: '#',
        code: '#'
    },
    {
        id: 3,
        title: 'Meditation App',
        description: 'Mindfulness application with progress tracking, guided sessions, and biofeedback integration for stress management.',
        image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=400&fit=crop',
        tech: ['React Native', 'Firebase', 'Redux', 'Expo'],
        category: 'mobile',
        date: '2025-11-10',
        demo: '#',
        code: '#'
    },
    {
        id: 4,
        title: 'Social Impact Tool',
        description: 'Analytics platform for NGOs to measure and visualize social impact with customizable dashboards and report generation.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
        tech: ['Angular', 'Django', 'AWS', 'Chart.js', 'PostgreSQL'],
        category: 'fullstack',
        date: '2025-08-05',
        demo: '#',
        code: '#'
    },
    {
        id: 5,
        title: 'UX Research Platform',
        description: 'Remote user research tool with sentiment analysis, heatmaps, session recording, and automated insight generation.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
        tech: ['Next.js', 'Express', 'Redis', 'Socket.io', 'TypeScript'],
        category: 'frontend',
        date: '2025-06-22',
        demo: '#',
        code: '#'
    },
    {
        id: 6,
        title: '3D Interactive Portfolio',
        description: 'Immersive 3D portfolio with WebGL, interactive animations, and real-time lighting effects for maximum visual impact.',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
        tech: ['Three.js', 'WebGL', 'GSAP', 'HTML5', 'Blender'],
        category: '3d',
        date: '2025-03-18',
        demo: '#',
        code: '#'
    },
    {
        id: 7,
        title: 'CBT Therapy App',
        description: 'Mental health application with cognitive behavioral therapy exercises, mood tracking, and therapist integration.',
        image: 'me.jpeg',
        tech: ['React', 'Node.js', 'WebRTC', 'MongoDB', 'Socket.io'],
        category: 'psychology',
        date: '2024-12-01',
        demo: '#',
        code: '#'
    },
    {
        id: 8,
        title: 'VR Therapy Environment',
        description: 'Virtual reality exposure therapy for anxiety treatment with controlled environments and real-time physiological monitoring.',
        image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&h=400&fit=crop',
        tech: ['Three.js', 'WebXR', 'React', 'Node.js', 'WebSocket'],
        category: '3d',
        date: '2024-09-14',
        demo: '#',
        code: '#'
    },
    {
        id: 9,
        title: 'Attention Tracker',
        description: 'Eye-tracking and engagement analysis for educational platforms using computer vision and machine learning.',
        image: 'me.jpeg',
        tech: ['Python', 'TensorFlow', 'D3.js', 'Flask', 'OpenCV'],
        category: 'psychology',
        date: '2024-05-30',
        demo: '#',
        code: '#'
    }
];

// ===== FILTER STATE =====
let currentCategory = 'all';
let currentDate = 'all';
let currentSearch = '';
let currentSort = 'newest';
let currentView = 'grid';

// ===== UTILITY FUNCTIONS =====
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function getYearFromDate(dateString) {
    return new Date(dateString).getFullYear().toString();
}

// ===== FILTER PROJECTS =====
function filterProjects() {
    let filtered = projects.filter(project => {
        // Category filter
        const matchesCategory = currentCategory === 'all' || project.category === currentCategory;
        
        // Date filter
        const projectYear = getYearFromDate(project.date);
        let matchesDate = true;
        if (currentDate === 'older') {
            matchesDate = parseInt(projectYear) < 2024;
        } else if (currentDate !== 'all') {
            matchesDate = projectYear === currentDate;
        }
        
        // Search filter
        const matchesSearch = currentSearch === '' ||
            project.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
            project.description.toLowerCase().includes(currentSearch.toLowerCase()) ||
            project.tech.some(t => t.toLowerCase().includes(currentSearch.toLowerCase()));
        
        return matchesCategory && matchesDate && matchesSearch;
    });
    
    // Apply sorting
    filtered = sortProjects(filtered);
    
    return filtered;
}

// ===== SORT PROJECTS =====
function sortProjects(projectsArray) {
    const sorted = [...projectsArray];
    
    switch(currentSort) {
        case 'newest':
            return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
        case 'oldest':
            return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
        case 'az':
            return sorted.sort((a, b) => a.title.localeCompare(b.title));
        case 'za':
            return sorted.sort((a, b) => b.title.localeCompare(a.title));
        default:
            return sorted;
    }
}

// ===== UPDATE FILTER TAGS =====
function updateFilterTags() {
    if (!filterTags) return;
    
    const tags = [];
    
    // Category tag
    const categoryNames = {
        all: 'All',
        frontend: 'Frontend',
        fullstack: 'Full Stack',
        psychology: 'Psychology',
        '3d': '3D',
        mobile: 'Mobile'
    };
    
    if (currentCategory !== 'all') {
        tags.push(`<span class="filter-tag">${categoryNames[currentCategory]} <i class="fas fa-times" onclick="removeFilter('category')"></i></span>`);
    }
    
    // Date tag
    const dateNames = {
        '2026': '2026',
        '2025': '2025',
        '2024': '2024',
        older: 'Older'
    };
    
    if (currentDate !== 'all') {
        tags.push(`<span class="filter-tag">${dateNames[currentDate]} <i class="fas fa-times" onclick="removeFilter('date')"></i></span>`);
    }
    
    // Search tag
    if (currentSearch) {
        tags.push(`<span class="filter-tag">"${currentSearch}" <i class="fas fa-times" onclick="removeFilter('search')"></i></span>`);
    }
    
    filterTags.innerHTML = tags.length ? tags.join('') : '<span class="filter-tag">No active filters</span>';
}

// ===== REMOVE FILTER =====
window.removeFilter = function(type) {
    switch(type) {
        case 'category':
            currentCategory = 'all';
            categoryBtns.forEach(btn => btn.classList.remove('active'));
            document.querySelector('[data-filter="all"]').classList.add('active');
            break;
        case 'date':
            currentDate = 'all';
            dateBtns.forEach(btn => btn.classList.remove('active'));
            document.querySelector('[data-date="all"]').classList.add('active');
            break;
        case 'search':
            currentSearch = '';
            if (searchInput) {
                searchInput.value = '';
                clearSearch.style.display = 'none';
            }
            break;
    }
    loadProjects();
};

// ===== LOAD PROJECTS =====
function loadProjects() {
    const noResults = document.getElementById('noResults');
    
    const filtered = filterProjects();
    
    // Update results count
    if (resultsCount) {
        resultsCount.textContent = `Showing ${filtered.length} project${filtered.length !== 1 ? 's' : ''}`;
    }
    
    // Update filter tags
    updateFilterTags();
    
    // Clear grid
    projectsGrid.innerHTML = '';
    
    // Show/hide no results
    if (filtered.length === 0) {
        noResults.classList.add('show');
        projectsGrid.style.display = 'none';
        return;
    }
    
    noResults.classList.remove('show');
    projectsGrid.style.display = 'grid';
    
    // Apply view class
    if (currentView === 'list') {
        projectsGrid.classList.add('list-view');
    } else {
        projectsGrid.classList.remove('list-view');
    }
    
    // Create project cards
    filtered.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-id', project.id);
        card.setAttribute('data-category', project.category);
        card.setAttribute('data-date', project.date);
        
        const categoryNames = {
            frontend: 'Frontend',
            fullstack: 'Full Stack',
            psychology: 'Psychology',
            '3d': '3D',
            mobile: 'Mobile'
        };
        
        const formattedDate = formatDate(project.date);
        
        card.innerHTML = `
            <div class="project-date">${formattedDate}</div>
            <div class="project-category">${categoryNames[project.category]}</div>
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description.substring(0, 100)}${project.description.length > 100 ? '...' : ''}</p>
                <div class="project-tech-mini">
                    ${project.tech.slice(0, 3).map(t => `<span>${t}</span>`).join('')}
                    ${project.tech.length > 3 ? `<span>+${project.tech.length - 3}</span>` : ''}
                </div>
                <a href="#" class="project-link">View Details <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
        
        card.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(project);
        });
        
        projectsGrid.appendChild(card);
    });
}

// ===== FILTER EVENT LISTENERS =====
// Category filters
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.filter;
        loadProjects();
    });
});

// Date filters
dateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        dateBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDate = btn.dataset.date;
        loadProjects();
    });
});

// Search
if (searchInput) {
    let timeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(timeout);
        if (e.target.value) {
            clearSearch.style.display = 'block';
        } else {
            clearSearch.style.display = 'none';
        }
        timeout = setTimeout(() => {
            currentSearch = e.target.value;
            loadProjects();
        }, 300);
    });
}

if (clearSearch) {
    clearSearch.addEventListener('click', () => {
        searchInput.value = '';
        clearSearch.style.display = 'none';
        currentSearch = '';
        loadProjects();
    });
}

// Sort
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        loadProjects();
    });
}

// Quick reset
if (quickReset) {
    quickReset.addEventListener('click', resetAllFilters);
}

// View toggle
viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        viewBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentView = btn.dataset.view;
        
        if (currentView === 'list') {
            projectsGrid.classList.add('list-view');
        } else {
            projectsGrid.classList.remove('list-view');
        }
    });
});

// Clear all filters
function resetAllFilters() {
    // Reset category
    categoryBtns.forEach(b => b.classList.remove('active'));
    document.querySelector('[data-filter="all"]').classList.add('active');
    currentCategory = 'all';
    
    // Reset date
    dateBtns.forEach(b => b.classList.remove('active'));
    document.querySelector('[data-date="all"]').classList.add('active');
    currentDate = 'all';
    
    // Reset search
    currentSearch = '';
    if (searchInput) {
        searchInput.value = '';
        clearSearch.style.display = 'none';
    }
    
    // Reset sort
    currentSort = 'newest';
    if (sortSelect) sortSelect.value = 'newest';
    
    loadProjects();
}

if (clearAllBtn) {
    clearAllBtn.addEventListener('click', resetAllFilters);
}

if (resetBtn) {
    resetBtn.addEventListener('click', resetAllFilters);
}

// ===== MODAL =====
function openModal(project) {
    // Create modal if it doesn't exist
    if (!modal) {
        createModal();
    }
    
    modalImage.src = project.image;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalDate.textContent = formatDate(project.date);
    modalDemo.href = project.demo;
    modalCode.href = project.code;
    
    modalTech.innerHTML = '';
    project.tech.forEach(tech => {
        const span = document.createElement('span');
        span.textContent = tech;
        modalTech.appendChild(span);
    });
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

if (closeModal) {
    closeModal.addEventListener('click', closeModalFunc);
}

window.addEventListener('click', (e) => {
    if (e.target === modal) closeModalFunc();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') closeModalFunc();
});

// Create modal if it doesn't exist
function createModal() {
    const modalHTML = `
        <div id="projectModal" class="modal">
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <div class="modal-body">
                    <img id="modalImage" src="" alt="Project image">
                    <div class="modal-header">
                        <h3 id="modalTitle"></h3>
                        <span class="modal-date" id="modalDate"></span>
                    </div>
                    <p id="modalDescription"></p>
                    <div class="modal-tech" id="modalTech"></div>
                    <div class="modal-links">
                        <a href="#" id="modalDemo" class="btn btn-primary" target="_blank">Live Demo</a>
                        <a href="#" id="modalCode" class="btn btn-secondary" target="_blank">View Code</a>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// ===== FORM =====
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        const preferWhatsApp = whatsappCheckbox ? whatsappCheckbox.checked : false;
        
        const submitBtn = document.getElementById('submitBtn');
        const formMessage = document.getElementById('formMessage');
        
        if (preferWhatsApp) {
            // Create WhatsApp message with form details
            const whatsappMessage = `*New Project Inquiry*\n\n*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject}\n*Message:* ${message}`;
            
            // Open WhatsApp
            openWhatsApp(whatsappMessage);
            
            // Show success message
            formMessage.className = 'form-message success';
            formMessage.textContent = 'Redirecting to WhatsApp...';
            
            // Reset form after delay
            setTimeout(() => {
                contactForm.reset();
                formMessage.style.display = 'none';
            }, 3000);
        } else {
            // Simulate email sending
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
            
            setTimeout(() => {
                formMessage.className = 'form-message success';
                formMessage.textContent = 'Message sent successfully! I\'ll get back to you soon.';
                contactForm.reset();
                
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
                
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }, 1500);
        }
    });
}

// ===== NEWSLETTER FORM =====
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        // Show success message
        const submitBtn = newsletterForm.querySelector('button');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-check"></i>';
        
        setTimeout(() => {
            alert('Thanks for subscribing! You\'ll receive updates soon.');
            newsletterForm.reset();
            submitBtn.innerHTML = originalText;
        }, 1000);
    });
}

// ===== WHATSAPP FUNCTIONS =====
function openWhatsApp(message, event) {
    if (event) event.preventDefault();
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
}

// Template buttons
templateBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const message = btn.dataset.message;
        openWhatsApp(message);
    });
});

// Floating WhatsApp button hide/show on scroll
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (floatingWhatsapp) {
        if (scrollTop > lastScrollTop && scrollTop > 500) {
            // Scrolling down - hide button
            floatingWhatsapp.style.transform = 'translateX(-100px)';
            floatingWhatsapp.style.opacity = '0';
            floatingWhatsapp.style.transition = 'all 0.3s ease';
        } else {
            // Scrolling up - show button
            floatingWhatsapp.style.transform = 'translateX(0)';
            floatingWhatsapp.style.opacity = '1';
        }
    }
    
    lastScrollTop = scrollTop;
});

// ===== CV DOWNLOAD =====
document.getElementById('downloadCV')?.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Create a dummy PDF for demonstration
    // In production, replace with actual CV file
    const link = document.createElement('a');
    link.href = 'cv_de_AdyelOmar.pdf';
    link.download = 'Adyel_Omar_CV.pdf';
    link.click();
    
    // Show success message
    const btn = e.currentTarget;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span>Downloaded!</span> <i class="fas fa-check"></i>';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
    }, 2000);
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== UPDATE FAVICON =====
function updateFavicon() {
    // Remove existing favicon if any
    const existingFavicon = document.querySelector('link[rel="icon"]');
    if (existingFavicon) {
        existingFavicon.remove();
    }
    
    // Create new favicon link
    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/jpeg';
    favicon.href = 'logo.jpeg';
    
    // Add to head
    document.head.appendChild(favicon);
    
    // Also add apple touch icon
    const appleIcon = document.createElement('link');
    appleIcon.rel = 'apple-touch-icon';
    appleIcon.href = 'logo.jpeg';
    document.head.appendChild(appleIcon);
}

// ===== ADD IMAGE ERROR HANDLING =====
function addImageErrorHandling() {
    // Handle profile image errors
    const profileImage = document.getElementById('profileImage');
    if (profileImage) {
        profileImage.onerror = function() {
            this.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop';
            console.log('Profile image failed to load, using fallback');
        };
    }
    
    // Handle logo errors
    const logoImages = document.querySelectorAll('.logo-img, .footer-logo, .loader-img');
    logoImages.forEach(img => {
        img.onerror = function() {
            this.style.display = 'none';
            console.log('Logo failed to load');
        };
    });
}

// ===== INITIALIZE =====
updateFavicon();
addImageErrorHandling();
loadProjects();

// Add CSS for modal if not present
if (!document.getElementById('modal-style')) {
    const style = document.createElement('style');
    style.id = 'modal-style';
    style.textContent = `
        .modal {
            display: none;
            position: fixed;
            z-index: 2000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            backdrop-filter: blur(10px);
            overflow: auto;
        }
        
        .modal-content {
            position: relative;
            background: var(--dark-light);
            margin: 5% auto;
            padding: 2rem;
            width: 90%;
            max-width: 600px;
            border-radius: 20px;
            border: 1px solid rgba(255, 76, 0, 0.3);
            animation: modalSlideIn 0.3s ease;
        }
        
        .close-modal {
            position: absolute;
            top: 1rem;
            right: 1.5rem;
            color: var(--gray);
            font-size: 2rem;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .close-modal:hover {
            color: var(--primary);
        }
        
        .modal-body img {
            width: 100%;
            max-height: 300px;
            object-fit: cover;
            border-radius: 10px;
            margin-bottom: 1.5rem;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .modal-header h3 {
            font-size: 1.5rem;
        }
        
        .modal-date {
            color: var(--gray);
            font-size: 0.9rem;
        }
        
        .modal-body p {
            color: var(--gray);
            margin-bottom: 1.5rem;
            line-height: 1.8;
        }
        
        .modal-tech {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            justify-content: center;
            margin-bottom: 1.5rem;
        }
        
        .modal-tech span {
            background: rgba(255, 76, 0, 0.1);
            color: var(--primary);
            padding: 0.3rem 1rem;
            border-radius: 50px;
            font-size: 0.8rem;
            border: 1px solid var(--primary);
        }
        
        .modal-links {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }
        
        @keyframes modalSlideIn {
            from {
                transform: translateY(-50px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}

// Add touch event handling for mobile
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// Preload images
function preloadImages() {
    const images = [
        'logo.jpeg',
        'me.jpeg',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&h=400&fit=crop'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

preloadImages();