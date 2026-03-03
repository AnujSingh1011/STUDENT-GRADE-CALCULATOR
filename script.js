document.addEventListener('DOMContentLoaded', () => {
    const subjectsContainer = document.getElementById('subjects-container');
    const addSubjectBtn = document.getElementById('add-subject-btn');
    const gradeForm = document.getElementById('grade-form');
    const resultsSection = document.getElementById('results-section');
    const resetBtn = document.getElementById('reset-btn');

    // New Elements for Report Card
    const makeReportBtn = document.getElementById('make-report-btn');
    const studentDetailsSection = document.getElementById('student-details-section');
    const studentDetailsForm = document.getElementById('student-details-form');
    const backToResultsBtn = document.getElementById('back-to-results-btn');
    const reportCardSection = document.getElementById('report-card-section');
    const backToDetailsBtn = document.getElementById('back-to-details-btn');
    const printBtn = document.getElementById('print-btn');
    const startOverBtn = document.getElementById('start-over-btn');

    // Values Elements
    const resTotal = document.getElementById('res-total');
    const resAverage = document.getElementById('res-average');
    const resGrade = document.getElementById('res-grade');

    let subjectCount = 0;
    let currentSubjectsData = [];
    let currentTotalMarks = 0;
    let currentMaxMarks = 0;
    let currentAverage = 0;
    let currentGrade = '';
    let currentGradeColor = '';

    // Initialize with 3 subjects
    addSubject();
    addSubject();
    addSubject();

    // Event Listeners
    addSubjectBtn.addEventListener('click', addSubject);

    gradeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateForm()) {
            calculateResults();
        }
    });

    resetBtn.addEventListener('click', () => {
        resultsSection.classList.add('results-hidden');
        setTimeout(() => {
            resultsSection.style.display = '';
            gradeForm.style.display = 'flex';
            // Add fade in animation to form
            gradeForm.style.animation = 'fadeInRow 0.4s ease';
        }, 300);
    });

    makeReportBtn.addEventListener('click', () => {
        resultsSection.classList.add('results-hidden');
        setTimeout(() => {
            resultsSection.style.display = 'none';
            studentDetailsSection.style.display = 'block';
            setTimeout(() => studentDetailsSection.classList.remove('results-hidden'), 10);
        }, 300);
    });

    backToResultsBtn.addEventListener('click', () => {
        studentDetailsSection.classList.add('results-hidden');
        setTimeout(() => {
            studentDetailsSection.style.display = 'none';
            resultsSection.style.display = '';
            setTimeout(() => resultsSection.classList.remove('results-hidden'), 10);
        }, 300);
    });

    studentDetailsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        generateReportCard();
    });

    backToDetailsBtn.addEventListener('click', () => {
        reportCardSection.classList.add('results-hidden');
        setTimeout(() => {
            reportCardSection.style.display = 'none';
            studentDetailsSection.style.display = 'block';
            setTimeout(() => studentDetailsSection.classList.remove('results-hidden'), 10);
        }, 300);
    });

    startOverBtn.addEventListener('click', () => {
        reportCardSection.classList.add('results-hidden');
        studentDetailsForm.reset();
        setTimeout(() => {
            reportCardSection.style.display = 'none';
            gradeForm.style.display = 'flex';
            gradeForm.style.animation = 'fadeInRow 0.4s ease';
        }, 300);
    });

    printBtn.addEventListener('click', () => {
        window.print();
    });

    function addSubject() {
        subjectCount++;
        const row = document.createElement('div');
        row.className = 'subject-row';
        row.innerHTML = `
            <div class="input-group">
                <label for="subject-${subjectCount}">Subject Name</label>
                <input type="text" id="subject-${subjectCount}" class="subject-name" placeholder="E.g. Mathematics" required>
            </div>
            <div class="input-group ${subjectCount === 1 ? '' : 'marks-group'}">
                <label for="marks-${subjectCount}">Marks (0-100)</label>
                <input type="number" id="marks-${subjectCount}" class="subject-marks" placeholder="0" min="0" max="100" step="0.1" required>
                <span class="error-msg">Please enter valid marks (0-100)</span>
            </div>
            ${subjectCount > 1 ? `
            <button type="button" class="remove-btn" aria-label="Remove subject">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
            ` : '<div style="width: 36px"></div>'}
        `;

        if (subjectCount > 1) {
            const removeBtn = row.querySelector('.remove-btn');
            removeBtn.addEventListener('click', () => {
                row.remove();
            });
        }

        subjectsContainer.appendChild(row);

        // Timeout to allow the DOM to update before scrolling
        setTimeout(() => {
            subjectsContainer.scrollTop = subjectsContainer.scrollHeight;
        }, 10);
    }

    function validateForm() {
        let isValid = true;
        const markInputs = document.querySelectorAll('.subject-marks');

        markInputs.forEach(input => {
            const val = parseFloat(input.value);
            const parent = input.closest('.input-group');
            if (isNaN(val) || val < 0 || val > 100) {
                parent.classList.add('error');
                isValid = false;
            } else {
                parent.classList.remove('error');
            }
        });

        return isValid;
    }

    function calculateResults() {
        const markInputs = document.querySelectorAll('.subject-marks');
        let totalMarks = 0;
        let count = 0;
        currentSubjectsData = [];

        const subjectRows = document.querySelectorAll('.subject-row');
        subjectRows.forEach(row => {
            const nameInput = row.querySelector('.subject-name');
            const markInput = row.querySelector('.subject-marks');
            if (nameInput && markInput) {
                currentSubjectsData.push({
                    name: nameInput.value || 'Unnamed Subject',
                    marks: parseFloat(markInput.value)
                });
            }
        });

        markInputs.forEach(input => {
            totalMarks += parseFloat(input.value);
            count++;
        });

        const averagePercentage = totalMarks / count;

        // Cache values for report card
        currentMaxMarks = count * 100;
        currentTotalMarks = totalMarks;
        currentAverage = averagePercentage;

        let grade = 'F';
        let gradeColor = '#ef4444'; // Red for F

        if (averagePercentage >= 90) {
            grade = 'A+';
            gradeColor = 'linear-gradient(135deg, #10b981, #34d399)'; // Emerald
        } else if (averagePercentage >= 80) {
            grade = 'A';
            gradeColor = 'linear-gradient(135deg, #3b82f6, #60a5fa)'; // Blue
        } else if (averagePercentage >= 70) {
            grade = 'B';
            gradeColor = 'linear-gradient(135deg, #8b5cf6, #a78bfa)'; // Violet
        } else if (averagePercentage >= 60) {
            grade = 'C';
            gradeColor = 'linear-gradient(135deg, #f59e0b, #fbbf24)'; // Amber
        } else if (averagePercentage >= 50) {
            grade = 'D';
            gradeColor = 'linear-gradient(135deg, #f97316, #fb923c)'; // Orange
        }

        currentGrade = grade;
        currentGradeColor = gradeColor;

        // Animate numbers
        animateValue(resTotal, 0, totalMarks, 1000, `out of ${count * 100}`);
        animateValue(resAverage, 0, averagePercentage, 1000, '%');

        resGrade.textContent = grade;
        resGrade.style.background = typeof gradeColor === 'string' && gradeColor.startsWith('linear') ? gradeColor : 'none';

        if (typeof gradeColor === 'string' && gradeColor.startsWith('linear')) {
            resGrade.style.webkitBackgroundClip = 'text';
            resGrade.style.webkitTextFillColor = 'transparent';
        } else {
            resGrade.style.color = gradeColor;
        }

        // Hide form, show results
        gradeForm.style.display = 'none';
        resultsSection.style.display = '';
        resultsSection.classList.remove('results-hidden');
    }

    function generateReportCard() {
        const name = document.getElementById('student-name').value;
        const roll = document.getElementById('student-roll').value;
        const stdClass = document.getElementById('student-class').value;
        const institute = document.getElementById('institute-name').value;

        // Populate header
        document.getElementById('rc-institute').textContent = institute || 'Institute Name';

        // Populate details
        document.getElementById('rc-name').textContent = name;
        document.getElementById('rc-roll').textContent = roll;
        document.getElementById('rc-class').textContent = stdClass;

        // Populate Table
        const tbody = document.getElementById('rc-table-body');
        tbody.innerHTML = '';
        currentSubjectsData.forEach(sub => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${sub.name}</td>
                <td>100</td>
                <td>${sub.marks}</td>
            `;
            tbody.appendChild(tr);
        });

        // Set Footers
        document.getElementById('rc-total-max').textContent = currentMaxMarks;
        document.getElementById('rc-total-obtained').textContent = currentTotalMarks;

        // Summary
        document.getElementById('rc-percentage').textContent = currentAverage.toFixed(2) + '%';
        const finalGradeEl = document.getElementById('rc-final-grade');
        finalGradeEl.textContent = currentGrade;

        if (typeof currentGradeColor === 'string' && currentGradeColor.startsWith('linear')) {
            finalGradeEl.style.background = currentGradeColor;
            finalGradeEl.style.webkitBackgroundClip = 'text';
            finalGradeEl.style.webkitTextFillColor = 'transparent';
        } else {
            finalGradeEl.style.color = currentGradeColor;
            finalGradeEl.style.background = 'none';
            finalGradeEl.style.webkitTextFillColor = 'initial';
        }

        // Transition from Details to Report Card
        studentDetailsSection.classList.add('results-hidden');
        setTimeout(() => {
            studentDetailsSection.style.display = 'none';
            reportCardSection.style.display = 'block';
            setTimeout(() => reportCardSection.classList.remove('results-hidden'), 10);
        }, 300);
    }

    function animateValue(obj, start, end, duration, suffix = '') {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Ease out quad
            const easeProgress = progress * (2 - progress);
            const currentVal = (easeProgress * (end - start)).toFixed(2);

            // Format to remove unnecessary decimals
            const formatted = parseFloat(currentVal) % 1 === 0 ? parseInt(currentVal) : parseFloat(currentVal).toFixed(2);

            if (suffix.startsWith('out of')) {
                obj.innerHTML = `${formatted} <span style="font-size: 1rem; color: var(--text-secondary); display: block;">${suffix}</span>`;
            } else {
                obj.textContent = formatted + suffix;
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
