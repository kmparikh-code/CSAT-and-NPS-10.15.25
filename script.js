// Survey data storage
const surveyData = {
    q1: '',
    q1_followup: '',
    q2: '',
    q3: '',
    q4: '',
    q5: '',
    q6: '',
    q7: '',
    q8: '',
    q8_followup: '',
    q9: '',
    q10: [],
    q10_other: '',
    q11: '',
    q12: '',
    q13: ''
};

// Prevent browser from remembering scroll positions
history.scrollRestoration = 'manual';

// Initialize the survey
document.addEventListener('DOMContentLoaded', function() {
    initializeButtons();
    initializeNavigation();
    initializeForm();
});

// Scroll to top function with multiple delayed calls
function scrollToTop() {
    // Immediate scroll
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Delayed scrolls to override any CSS animations or browser reflows
    setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }, 100);
    
    setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }, 350);
    
    setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }, 600);
    
    setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }, 1000);
}

// Initialize button click handlers
function initializeButtons() {
    const buttons = document.querySelectorAll('.option-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const question = this.getAttribute('data-question');
            const value = this.getAttribute('data-value');
            const isMulti = this.classList.contains('multi');
            
            if (isMulti) {
                handleMultipleChoice(this, question, value);
            } else {
                handleSingleChoice(this, question, value);
            }
        });
    });
}

// Handle single choice questions
function handleSingleChoice(button, question, value) {
    // Remove selected class from all buttons in this question
    const questionButtons = document.querySelectorAll(`[data-question="${question}"]`);
    questionButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Add selected class to clicked button
    button.classList.add('selected');
    
    // Store the value
    surveyData[question] = value;
    
    // Handle conditional displays
    
    // Q1 follow-up
    if (question === 'q1') {
        const followupBlock = document.getElementById('q1_followup_block');
        followupBlock.style.display = 'block';
    }
    
    // Q8 follow-up
    if (question === 'q8') {
        const followupBlock = document.getElementById('q8_followup_block');
        followupBlock.style.display = 'block';
    }
    
    // Q9 conditional (show Q10 if "No")
    if (question === 'q9') {
        const q10Block = document.getElementById('q10_block');
        if (value === 'No') {
            q10Block.style.display = 'block';
        } else {
            q10Block.style.display = 'none';
            // Clear Q10 data if hidden
            surveyData.q10 = [];
            surveyData.q10_other = '';
            // Deselect all Q10 buttons
            const q10Buttons = document.querySelectorAll('[data-question="q10"]');
            q10Buttons.forEach(btn => btn.classList.remove('selected'));
            // Hide Q10 other text box
            document.getElementById('q10_other_block').style.display = 'none';
        }
    }
}

// Handle multiple choice question (Q10)
function handleMultipleChoice(button, question, value) {
    // Toggle selected class
    button.classList.toggle('selected');
    
    // Update array
    const index = surveyData[question].indexOf(value);
    if (index > -1) {
        surveyData[question].splice(index, 1);
    } else {
        surveyData[question].push(value);
    }
    
    // Handle "Other" conditional display for Q10
    if (question === 'q10' && value === 'Other') {
        const otherBlock = document.getElementById('q10_other_block');
        if (surveyData[question].includes('Other')) {
            otherBlock.style.display = 'block';
        } else {
            otherBlock.style.display = 'none';
        }
    }
}

// Initialize navigation
function initializeNavigation() {
    const nextButton = document.getElementById('nextButton');
    const previousButton = document.getElementById('previousButton');
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');
    
    // Next button - go to page 2
    nextButton.addEventListener('click', function() {
        page1.style.display = 'none';
        page2.style.display = 'block';
        scrollToTop();
    });
    
    // Previous button - go back to page 1
    previousButton.addEventListener('click', function() {
        page2.style.display = 'none';
        page1.style.display = 'block';
        scrollToTop();
    });
}

// Initialize form submission
function initializeForm() {
    const form = document.getElementById('surveyForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect text input values
        surveyData.q1_followup = document.getElementById('q1_followup').value;
        surveyData.q8_followup = document.getElementById('q8_followup').value;
        surveyData.q10_other = document.getElementById('q10_other').value;
        surveyData.q13 = document.getElementById('q13').value;
        
        // Log survey data (in production, this would be sent to a server)
        console.log('Survey submitted:', surveyData);
        
        // Show thank you page
        document.getElementById('surveyForm').style.display = 'none';
        document.getElementById('thankYouPage').style.display = 'block';
        
        // Scroll to top
        scrollToTop();
    });
}

