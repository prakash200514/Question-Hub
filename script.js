document.addEventListener('DOMContentLoaded', () => {
    // Force reset if old academic data exists
    const existingApproved = JSON.parse(localStorage.getItem('approved_uploads') || '[]');
    const hasAcademicData = existingApproved.some(item => 
        item.subject === 'Mathematics' || item.subject === 'Physics' || item.subject === 'Chemistry'
    );

    if (hasAcademicData || (!localStorage.getItem('approved_uploads') && !localStorage.getItem('pending_uploads'))) {
        const defaultResources = [
            { title: 'Top 50 Java/Spring Boot Questions', subject: 'Technical Interview', grade: 'Senior Dev', category: 'Interview Questions', description: 'Comprehensive guide for Senior Developer roles.' },
            { title: 'Behavioral Question Scenarios', subject: 'HR Interview', grade: 'All Levels', category: 'Preparation Guide', description: 'Master the STAR method for behavioral questions.' },
            { title: 'Logical Reasoning Mock Test', subject: 'Aptitude', grade: 'Entry Level', category: 'Aptitude Test', description: '30 questions on puzzles and data interpretation.' }
        ];
        localStorage.setItem('approved_uploads', JSON.stringify(defaultResources));
        localStorage.removeItem('pending_uploads'); // Clear old pending academic papers too
    }

    renderApprovedPapers();

    // Smooth scroll for nav links
    const links = document.querySelectorAll('.nav-links a, .hero-btns button, .footer-links a');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            let targetId = link.getAttribute('href');
            
            if (!targetId && link.id === 'cta-browse') targetId = '#papers';
            if (!targetId && link.id === 'cta-upload') targetId = '#upload';
            
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Search Functionality
    const searchInput = document.getElementById('paper-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const paperCards = document.querySelectorAll('.paper-card');
            
            paperCards.forEach(card => {
                const text = card.innerText.toLowerCase();
                card.style.display = text.includes(query) ? 'flex' : 'none';
            });
        });
    }

    // Upload Interaction
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const submitBtn = document.getElementById('submit-upload');

    if (dropZone) {
        dropZone.addEventListener('click', () => fileInput.click());

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('drag-over');
        });

        ['dragleave', 'drop'].forEach(event => {
            dropZone.addEventListener(event, () => dropZone.classList.remove('drag-over'));
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            const files = e.dataTransfer.files;
            if (files.length) handleFileSelect(files[0]);
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length) handleFileSelect(e.target.files[0]);
        });
    }

    function handleFileSelect(file) {
        const dropZoneText = dropZone.querySelector('p');
        dropZoneText.innerHTML = `Selected: <strong>${file.name}</strong>`;
        dropZone.style.borderColor = 'var(--accent-primary)';
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const titleInput = document.querySelector('input[placeholder*="Google HR"]');
            const categorySelect = document.querySelector('select');
            const subjectInput = document.querySelector('input[placeholder*="Amazon"]');
            const gradeInput = document.querySelector('input[placeholder*="Software Engineer"]');

            if (titleInput.value && subjectInput.value && gradeInput.value) {
                const newUpload = {
                    title: titleInput.value,
                    category: categorySelect.value,
                    subject: subjectInput.value,
                    grade: gradeInput.value,
                    description: `Interview prep for ${subjectInput.value} - ${gradeInput.value}.`,
                    status: 'pending',
                    timestamp: new Date().getTime()
                };

                const pending = JSON.parse(localStorage.getItem('pending_uploads') || '[]');
                pending.push(newUpload);
                localStorage.setItem('pending_uploads', JSON.stringify(pending));

                alert('Thank you! Your interview resource has been submitted and is currently pending admin approval.');
                
                // Reset form
                titleInput.value = '';
                subjectInput.value = '';
                gradeInput.value = '';
                dropZone.querySelector('p').innerHTML = 'Upload Interview Transcript or <strong>Browse Files</strong>';
                dropZone.style.borderColor = 'var(--glass-border)';
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }

    function renderApprovedPapers() {
        const paperList = document.getElementById('paper-list');
        if (!paperList) return;

        const approved = JSON.parse(localStorage.getItem('approved_uploads') || '[]');
        paperList.innerHTML = '';

        approved.forEach(paper => {
            const card = document.createElement('div');
            card.className = 'feature-card glass paper-card visible';
            card.innerHTML = `
                <div class="tag">${paper.subject}</div>
                <h3>${paper.title}</h3>
                <p>${paper.grade} - ${paper.description}</p>
                <button class="btn btn-outline download-btn">View Resource</button>
            `;
            paperList.appendChild(card);
        });
    }

    // Intersection Observer for scroll reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .collab-text, .collab-image, .upload-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.innerHTML = `.visible { opacity: 1 !important; transform: translateY(0) !important; }`;
    document.head.appendChild(style);
});
