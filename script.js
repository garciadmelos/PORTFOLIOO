
document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
    
  
    initTheme();
    initMobileMenu();
    initTypingEffect();
    initScrollAnimations();
    initSkillsAnimation();
    initProjectFilters();
    initContactForm();
    initScrollToTop();

    updateActiveNavigation();
});


function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
  
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });
}

function setTheme(theme) {
    const html = document.documentElement;
    const themeIcon = document.querySelector('.theme-icon');
    
    if (theme === 'dark') {
        html.classList.add('dark');
        themeIcon.setAttribute('data-lucide', 'sun');
    } else {
        html.classList.remove('dark');
        themeIcon.setAttribute('data-lucide', 'moon');
    }
    
    localStorage.setItem('theme', theme);
    lucide.createIcons();
}


function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const menuIcon = mobileMenuToggle.querySelector('.menu-icon');
    
    mobileMenuToggle.addEventListener('click', function() {
        const isOpen = mobileNav.classList.contains('show');
        
        if (isOpen) {
            mobileNav.classList.remove('show');
            menuIcon.setAttribute('data-lucide', 'menu');
        } else {
            mobileNav.classList.add('show');
            menuIcon.setAttribute('data-lucide', 'x');
        }
        
        lucide.createIcons();
    });
    
    
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileNav.classList.remove('show');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });
}


function initTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    const texts = [
       
    ];
    
    let currentIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeText() {
        const currentText = texts[currentIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; 
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            currentIndex = (currentIndex + 1) % texts.length;
            typeSpeed = 500; 
        }
        
        setTimeout(typeText, typeSpeed);
    }
    
    typeText();
}


function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    
    const elementsToAnimate = [
        '.stat-card',
        '.skill-category',
        '.additional-skill',
        '.project-card',
        '.contact-card'
    ];
    
    elementsToAnimate.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            element.classList.add('animate-on-scroll');
            element.style.animationDelay = `${index * 100}ms`;
            observer.observe(element);
        });
    });
}

function initSkillsAnimation() {
    const skillsSection = document.getElementById('skills');
    let skillsAnimated = false;
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                animateSkillBars();
                skillsAnimated = true;
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(skillsSection);
}

function animateSkillBars() {
    setTimeout(() => {
        const progressBars = document.querySelectorAll('.progress-fill');
        progressBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress + '%';
        });
    }, 500);
}

function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}


function initContactForm() {
    const form = document.getElementById('contact-form');
    const phoneInput = document.getElementById('phone');
    
  
    phoneInput.addEventListener('input', function() {
        let value = this.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        }
        
        this.value = value.substring(0, 15);
    });
    
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            message: formData.get('message')
        };
        
        
        if (!validateForm(data)) {
            return;
        }
        
       
        submitContactForm(data);
    });
}

function validateForm(data) {
    if (!data.name.trim()) {
        showToast('Por favor, insira seu nome', 'error');
        return false;
    }
    
    if (!data.email.trim() || !isValidEmail(data.email)) {
        showToast('Por favor, insira um email válido', 'error');
        return false;
    }
    
    if (!data.phone.trim() || data.phone.replace(/\D/g, '').length < 10) {
        showToast('Por favor, insira um telefone válido', 'error');
        return false;
    }
    
    if (!data.message.trim()) {
        showToast('Por favor, insira sua mensagem', 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

async function submitContactForm(data) {
    const submitButton = document.querySelector('#contact-form button[type="submit"]');
    const buttonText = submitButton.querySelector('.btn-text');
    const spinner = submitButton.querySelector('.loading-spinner');
    
   
    submitButton.disabled = true;
    buttonText.textContent = 'Enviando...';
    spinner.style.display = 'block';
    
    try {
      
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        
        showToast('Mensagem enviada com sucesso! Retornarei em breve.', 'success');
        document.getElementById('contact-form').reset();
        
    } catch (error) {
        showToast('Erro ao enviar mensagem. Tente novamente.', 'error');
    } finally {
      
        submitButton.disabled = false;
        buttonText.textContent = 'Enviar Mensagem';
        spinner.style.display = 'none';
    }
}


function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'check-circle' : 'x-circle';
    
    toast.innerHTML = `
        <i data-lucide="${icon}" class="toast-icon"></i>
        <span class="toast-message">${message}</span>
    `;
    
    container.appendChild(toast);
    lucide.createIcons();
    
  
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (container.contains(toast)) {
                container.removeChild(toast);
            }
        }, 300);
    }, 5000);
}


function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = 64;
        const elementPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

function updateActiveNavigation() {
    const sections = ['home', 'about', 'skills', 'projects', 'contact'];
    const navLinks = document.querySelectorAll('[data-section]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                const rect = element.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    current = section;
                }
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    });
}


function initScrollToTop() {
    const scrollTopButton = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopButton.style.opacity = '1';
        } else {
            scrollTopButton.style.opacity = '0.5';
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


const projectsData = [
    {
        id: 0,
        title: 'E-commerce Platform',
        description: '',
        image: 'sla.PNG',
        technologies: ['HTML','CSS'],
        duration: '2 meses',
        teamSize: '1 pessoa',
        status: 'Concluído',
        features: [
           
        ],
       
        github: 'https://garciadmelos.github.io/site3Grid/',
        demo: 'https://exemplo.com'
    },
    {
        id: 1,
        title: 'Task Management App',
        description: '',
        image: 'sla2.png',
        technologies: ['HTML','CSS'],
        duration: '2 meses',
        teamSize: '1 pessoa',
        status: 'Concluído',
        features: [
            
        ],
        challenges: '',
        github: 'https://garciadmelos.github.io/site/',
        demo: 'https://exemplo.com'
    },
    {
        id: 2,
        title: 'Portfolio Website',
        description: '',
        image: 'sla4.PNG',
        technologies: ['HTML', 'CSS'],
        duration: '1 mês',
        teamSize: '1 pessoa',
        status: 'Concluído',
        features: [
         
        ],
        challenges: '',
        github: 'https://meloisadora.github.io/site/',
        demo: 'https://exemplo.com'
    }
];

function openProjectModal(projectId) {
    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    const project = projectsData[projectId];
    
    modalTitle.textContent = project.title;
    
    modalBody.innerHTML = `
        <div class="modal-project-content">
            <div class="modal-project-grid">
                <div class="modal-project-image">
                    <img src="${project.image}" alt="${project.title}" />
                </div>
                
                <div class="modal-project-info">
                    <div class="modal-section">
                        <h4</h4>
                        <p>${project.description}</p>
                    </div>
                    
                    <div class="modal-meta">
                        <div class="modal-meta-item">
                            <i data-lucide="calendar" class="modal-icon"></i>
                            <span>Duração: ${project.duration}</span>
                        </div>
                        <div class="modal-meta-item">
                            <i data-lucide="users" class="modal-icon"></i>
                            <span>Equipe: ${project.teamSize}</span>
                        </div>
                    </div>
                    
                    <div class="modal-section">
                        <h4>Tecnologias</h4>
                        <div class="modal-tech-tags">
                            ${project.technologies.map(tech => 
                                `<span class="tech-tag">${tech}</span>`
                            ).join('')}
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="modal-details">
                <div class="modal-section">
                    <h4</h4>
                    <ul class="modal-features">
                        ${project.features.map(feature => 
                            `<li><span class="feature-dot"></span><span>${feature}</span></li>`
                        ).join('')}
                    </ul>
                </div>
                
                <div class="modal-section">
                    <h4> </h4>
                    <p>${project.challenges}</p>
                </div>
                
                <div class="modal-actions">
                    <a href="${project.github}" target="_blank" class="btn btn-primary">
                        <i data-lucide="github"></i>
                        Código no GitHub
                    </a>
                    
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('show');
    lucide.createIcons();
    
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeProjectModal();
        }
    });
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('show');
}


document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});


const modalStyles = `
<style>
.modal-project-content {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.modal-project-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    align-items: start;
}

.modal-project-image img {
    width: 100%;
    height: 16rem;
    object-fit: cover;
    border-radius: var(--radius);
}

.modal-project-info {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.modal-section h4 {
    color: var(--foreground);
    margin-bottom: 0.5rem;
}

.modal-section p {
    font-size: 0.875rem;
    color: var(--muted-foreground);
    margin: 0;
}

.modal-meta {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
}

.modal-meta-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
}

.modal-icon {
    width: 1rem;
    height: 1rem;
    color: var(--primary);
}

.modal-tech-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.modal-details {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.modal-features {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.modal-features li {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    font-size: 0.875rem;
    color: var(--muted-foreground);
}

.feature-dot {
    width: 0.375rem;
    height: 0.375rem;
    background-color: var(--primary);
    border-radius: 50%;
    margin-top: 0.5rem;
    flex-shrink: 0;
}

.modal-actions {
    display: flex;
    gap: 1rem;
    padding-top: 1rem;
}

@media (max-width: 768px) {
    .modal-project-grid {
        grid-template-columns: 1fr;
    }
    
    .modal-meta {
        grid-template-columns: 1fr;
    }
    
    .modal-actions {
        flex-direction: column;
    }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', modalStyles);