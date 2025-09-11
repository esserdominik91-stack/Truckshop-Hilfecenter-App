// Truckshop Hilfecenter - Troubleshooting Engine
// Interaktive Baumdiagramm-Navigation und Problemlösungs-System

class TroubleshootingEngine {
    constructor() {
        this.currentSession = null;
        this.history = [];
        this.currentStep = null;
        this.selectedAnswers = {};
        this.completedSteps = [];
        
        this.initializeElements();
        this.bindEvents();
    }
    
    initializeElements() {
        // Screen Elements
        this.welcomeScreen = document.getElementById('welcomeScreen');
        this.troubleshootingScreen = document.getElementById('troubleshootingScreen');
        this.solutionScreen = document.getElementById('solutionScreen');
        this.loadingIndicator = document.getElementById('loadingIndicator');
        
        // Navigation Elements
        this.breadcrumb = document.getElementById('breadcrumb');
        this.backBtn = document.getElementById('backBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        
        // Progress Elements
        this.progressBar = document.getElementById('progressBar');
        this.progressText = document.getElementById('progressText');
        
        // Content Elements
        this.currentStepElement = document.getElementById('currentStep');
    }
    
    bindEvents() {
        // Navigation Events
        this.backBtn?.addEventListener('click', () => this.goBack());
        this.prevBtn?.addEventListener('click', () => this.previousStep());
        this.nextBtn?.addEventListener('click', () => this.nextStep());
        
        // URL Parameter Handling
        this.handleUrlParameters();
        
        // Window Events
        window.addEventListener('popstate', () => this.handleUrlParameters());
    }
    
    handleUrlParameters() {
        const params = new URLSearchParams(window.location.search);
        const category = params.get('category');
        const action = params.get('action');
        
        if (category && typeof troubleshootingData !== 'undefined' && troubleshootingData[category]) {
            this.startTroubleshooting(category);
        } else if (action === 'emergency') {
            this.showEmergencyContacts();
        }
    }
    
    startTroubleshooting(categoryId) {
        console.log('Starting troubleshooting for:', categoryId);
        
        // Check if troubleshootingData is available
        if (typeof troubleshootingData === 'undefined') {
            this.showError('Troubleshooting-Daten nicht geladen. Seite wird neu geladen...');
            setTimeout(() => window.location.reload(), 2000);
            return;
        }
        
        // Legacy category mapping for backward compatibility
        const categoryMapping = {
            'electrical': 'troubleshooting',
            'water': 'troubleshooting', 
            'heating': 'troubleshooting',
            'mechanical': 'troubleshooting',
            'appliances': 'troubleshooting',
            'other': 'maintenance'
        };
        
        // Use mapping if it exists, otherwise use categoryId directly
        const mappedCategoryId = categoryMapping[categoryId] || categoryId;
        console.log('Mapped category ID:', mappedCategoryId);
        
        const category = troubleshootingData[mappedCategoryId];
        
        if (!category) {
            console.error('Available categories:', Object.keys(troubleshootingData));
            this.showError(`Kategorie nicht gefunden: ${categoryId} (mapped: ${mappedCategoryId})`);
            return;
        }
        
        console.log('Category found:', category.title);
        
        // Initialize session
        this.currentSession = {
            categoryId: mappedCategoryId,
            category: category,
            startTime: new Date(),
            path: []
        };
        
        this.history = [];
        this.selectedAnswers = {};
        this.completedSteps = [];
        
        // Update URL
        const url = new URL(window.location);
        url.searchParams.set('category', mappedCategoryId);
        window.history.pushState({}, '', url.toString());
        
        // Start with the tree root
        this.currentStep = category.tree;
        this.showTroubleshootingScreen();
        this.renderCurrentStep();
        this.updateProgress();
    }
    
    showTroubleshootingScreen() {
        this.showScreen('troubleshooting');
        this.updateBreadcrumb();
        this.backBtn.classList.remove('hidden');
    }
    
    showScreen(screenName) {
        // Hide all screens
        this.welcomeScreen.classList.add('hidden');
        this.troubleshootingScreen.classList.add('hidden');
        this.solutionScreen.classList.add('hidden');
        this.loadingIndicator.classList.add('hidden');
        
        // Show target screen
        switch(screenName) {
            case 'welcome':
                this.welcomeScreen.classList.remove('hidden');
                this.backBtn.classList.add('hidden');
                break;
            case 'troubleshooting':
                this.troubleshootingScreen.classList.remove('hidden');
                break;
            case 'solution':
                this.solutionScreen.classList.remove('hidden');
                break;
            case 'loading':
                this.loadingIndicator.classList.remove('hidden');
                break;
        }
    }
    
    renderCurrentStep() {
        if (!this.currentStep) return;
        
        const step = this.currentStep;
        let html = '';
        
        // Step Title and Instructions
        html += `
            <div class="mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-3">${step.question}</h3>
                ${step.instructions ? this.renderInstructions(step.instructions) : ''}
                ${step.severity ? this.renderSeverityAlert(step.severity) : ''}
            </div>
        `;
        
        // Step Content based on type
        switch(step.type) {
            case 'single-choice':
                html += this.renderSingleChoice(step);
                break;
            case 'multiple-choice':
                html += this.renderMultipleChoice(step);
                break;
            case 'yes-no':
                html += this.renderYesNo(step);
                break;
            case 'checklist':
                html += this.renderChecklist(step);
                break;
            case 'step-by-step':
                html += this.renderStepByStep(step);
                break;
            case 'emergency-checklist':
                html += this.renderEmergencyChecklist(step);
                break;
            default:
                html += '<p class="text-gray-600">Unbekannter Schritt-Typ</p>';
        }
        
        this.currentStepElement.innerHTML = html;
        this.currentStepElement.classList.add('fade-in');
        
        // Bind events for interactive elements
        this.bindStepEvents();
        this.updateNavigationButtons();
    }
    
    bindStepEvents() {
        // Bind events for question cards
        const questionCards = document.querySelectorAll('.question-card');
        questionCards.forEach(card => {
            card.addEventListener('click', (e) => {
                // Click event is handled by onclick attributes in HTML
            });
        });
        
        // Bind events for checklist items
        const checklistItems = document.querySelectorAll('.checklist-checkbox');
        checklistItems.forEach(checkbox => {
            checkbox.addEventListener('click', (e) => {
                // Click event is handled by onclick attributes in HTML
            });
        });
    }
    
    renderInstructions(instructions) {
        if (Array.isArray(instructions)) {
            return `
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <div class="flex items-start">
                        <i class="fas fa-info-circle text-blue-600 text-lg mr-3 mt-1"></i>
                        <div>
                            <h4 class="font-medium text-blue-900 mb-2">Anweisungen:</h4>
                            <ul class="text-blue-800 text-sm space-y-1">
                                ${instructions.map(inst => `<li>• ${inst}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <div class="flex items-start">
                        <i class="fas fa-info-circle text-blue-600 text-lg mr-3"></i>
                        <p class="text-blue-800 text-sm">${instructions}</p>
                    </div>
                </div>
            `;
        }
    }
    
    renderSeverityAlert(severity) {
        const severityConfig = {
            danger: {
                bg: 'bg-red-50',
                border: 'border-red-200',
                icon: 'fas fa-exclamation-triangle',
                iconColor: 'text-red-600',
                textColor: 'text-red-800',
                title: 'ACHTUNG - GEFAHR!'
            },
            warning: {
                bg: 'bg-yellow-50',
                border: 'border-yellow-200',
                icon: 'fas fa-exclamation-circle',
                iconColor: 'text-yellow-600',
                textColor: 'text-yellow-800',
                title: 'Warnung'
            },
            info: {
                bg: 'bg-blue-50',
                border: 'border-blue-200',
                icon: 'fas fa-info-circle',
                iconColor: 'text-blue-600',
                textColor: 'text-blue-800',
                title: 'Information'
            }
        };
        
        const config = severityConfig[severity] || severityConfig.info;
        
        return `
            <div class="${config.bg} ${config.border} border rounded-lg p-4 mb-4">
                <div class="flex items-center">
                    <i class="${config.icon} ${config.iconColor} text-lg mr-3"></i>
                    <h4 class="font-bold ${config.textColor}">${config.title}</h4>
                </div>
            </div>
        `;
    }
    
    renderSingleChoice(step) {
        let html = '<div class="space-y-3">';
        
        step.options.forEach((option, index) => {
            const selected = this.selectedAnswers[step.id] === option.id;
            html += `
                <div class="question-card ${selected ? 'selected' : ''}" 
                     data-option-id="${option.id}" 
                     onclick="troubleshootingEngine.selectOption('${step.id}', '${option.id}')">
                    <div class="flex items-center">
                        <div class="flex-shrink-0 w-6 h-6 border-2 border-gray-300 rounded-full mr-3 
                                    ${selected ? 'bg-blue-600 border-blue-600' : ''} 
                                    flex items-center justify-center">
                            ${selected ? '<i class="fas fa-check text-white text-xs"></i>' : ''}
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-gray-900">${option.text}</p>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    renderMultipleChoice(step) {
        let html = '<div class="space-y-3">';
        
        step.options.forEach((option, index) => {
            const selected = this.selectedAnswers[`${step.id}_${option.id}`] === true;
            html += `
                <div class="question-card ${selected ? 'selected' : ''}" 
                     data-option-id="${option.id}" 
                     onclick="troubleshootingEngine.toggleMultipleChoice('${step.id}', '${option.id}')">
                    <div class="flex items-center">
                        <div class="flex-shrink-0 w-6 h-6 border-2 border-gray-300 rounded mr-3 
                                    ${selected ? 'bg-blue-600 border-blue-600' : ''} 
                                    flex items-center justify-center">
                            ${selected ? '<i class="fas fa-check text-white text-xs"></i>' : ''}
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-gray-900">${option.text}</p>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    renderYesNo(step) {
        const selectedYes = this.selectedAnswers[step.id] === 'yes';
        const selectedNo = this.selectedAnswers[step.id] === 'no';
        
        return `
            <div class="grid grid-cols-2 gap-4">
                <div class="question-card ${selectedYes ? 'selected' : ''}" 
                     onclick="troubleshootingEngine.selectOption('${step.id}', 'yes')">
                    <div class="text-center py-4">
                        <i class="fas fa-check-circle text-3xl text-green-600 mb-2"></i>
                        <p class="font-bold text-gray-900">Ja</p>
                    </div>
                </div>
                <div class="question-card ${selectedNo ? 'selected' : ''}" 
                     onclick="troubleshootingEngine.selectOption('${step.id}', 'no')">
                    <div class="text-center py-4">
                        <i class="fas fa-times-circle text-3xl text-red-600 mb-2"></i>
                        <p class="font-bold text-gray-900">Nein</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    renderChecklist(step) {
        let html = '<div class="space-y-3">';
        
        step.items.forEach((item, index) => {
            const checked = this.selectedAnswers[`${step.id}_${item.id}`] === true;
            html += `
                <div class="checklist-item ${checked ? 'completed' : ''}">
                    <div class="checklist-checkbox ${checked ? 'checked' : ''}" 
                         onclick="troubleshootingEngine.toggleChecklistItem('${step.id}', '${item.id}')">
                    </div>
                    <div class="flex-1">
                        <p class="font-medium text-gray-900 ${item.critical ? 'text-red-700' : ''}">${item.text}</p>
                        ${item.warning ? `<p class="text-sm text-orange-600 mt-1"><i class="fas fa-exclamation-triangle mr-1"></i>${item.warning}</p>` : ''}
                        ${item.info ? `<p class="text-sm text-blue-600 mt-1"><i class="fas fa-info-circle mr-1"></i>${item.info}</p>` : ''}
                        ${item.action ? `<button class="text-sm text-blue-600 hover:text-blue-800 mt-1" onclick="troubleshootingEngine.performAction('${item.action}')">→ ${item.action}</button>` : ''}
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    renderStepByStep(step) {
        let html = '<div class="space-y-4">';
        
        step.steps.forEach((stepItem, index) => {
            html += `
                <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <div class="flex items-start">
                        <div class="step-indicator completed mr-4">${index + 1}</div>
                        <div class="flex-1">
                            <h4 class="font-semibold text-gray-900 mb-2">${stepItem.title}</h4>
                            <p class="text-gray-700 mb-2">${stepItem.content}</p>
                            ${stepItem.warning ? `<p class="text-sm text-orange-600"><i class="fas fa-exclamation-triangle mr-1"></i>${stepItem.warning}</p>` : ''}
                            ${stepItem.image ? `<img src="images/${stepItem.image}" alt="${stepItem.title}" class="mt-3 max-w-full h-auto rounded-lg">` : ''}
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    renderEmergencyChecklist(step) {
        let html = `
            <div class="emergency-alert mb-6">
                <div class="flex items-center mb-3">
                    <i class="fas fa-exclamation-triangle text-red-600 text-2xl mr-3"></i>
                    <h4 class="text-lg font-bold text-red-700">NOTFALL-PROTOKOLL</h4>
                </div>
                <p class="text-red-700">Befolgen Sie diese Schritte sofort und in der angegebenen Reihenfolge!</p>
            </div>
        `;
        
        html += '<div class="space-y-3">';
        
        step.items.forEach((item, index) => {
            const checked = this.selectedAnswers[`${step.id}_${item.id}`] === true;
            html += `
                <div class="checklist-item ${checked ? 'completed' : ''} ${item.critical ? 'border-red-300 bg-red-50' : ''}">
                    <div class="checklist-checkbox ${checked ? 'checked' : ''}" 
                         onclick="troubleshootingEngine.toggleChecklistItem('${step.id}', '${item.id}')">
                    </div>
                    <div class="flex-1">
                        <p class="font-bold text-gray-900 ${item.critical ? 'text-red-700' : ''}">${index + 1}. ${item.text}</p>
                        ${item.warning ? `<p class="text-sm text-red-600 mt-1 font-medium"><i class="fas fa-exclamation-triangle mr-1"></i>${item.warning}</p>` : ''}
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    selectOption(stepId, optionId) {
        this.selectedAnswers[stepId] = optionId;
        
        // Re-render to show selection
        this.renderCurrentStep();
        
        // Enable next button
        this.updateNavigationButtons();
    }
    
    toggleChecklistItem(stepId, itemId) {
        const key = `${stepId}_${itemId}`;
        this.selectedAnswers[key] = !this.selectedAnswers[key];
        
        // Re-render to show changes
        this.renderCurrentStep();
        this.updateNavigationButtons();
    }
    
    toggleMultipleChoice(stepId, optionId) {
        const key = `${stepId}_${optionId}`;
        this.selectedAnswers[key] = !this.selectedAnswers[key];
        
        // Re-render to show changes
        this.renderCurrentStep();
        this.updateNavigationButtons();
    }
    
    performAction(actionId) {
        // Handle specific actions
        this.showToast(`Aktion ausgeführt: ${actionId}`, 'info');
    }
    
    nextStep() {
        if (!this.canProceed()) return;
        
        // Add current step to history
        this.history.push({
            step: this.currentStep,
            answers: { ...this.selectedAnswers }
        });
        
        // Determine next step
        const nextStepId = this.determineNextStep();
        
        if (!nextStepId) {
            this.showError('Nächster Schritt konnte nicht bestimmt werden');
            return;
        }
        
        // Handle solutions
        if (nextStepId.startsWith('solution_')) {
            this.showSolution(nextStepId);
            return;
        }
        
        // Load next step
        const category = this.currentSession.category;
        const nextStep = category.steps[nextStepId];
        
        if (!nextStep) {
            this.showError('Schritt nicht gefunden: ' + nextStepId);
            return;
        }
        
        this.currentStep = nextStep;
        this.currentSession.path.push(nextStepId);
        
        this.renderCurrentStep();
        this.updateProgress();
    }
    
    determineNextStep() {
        const step = this.currentStep;
        const stepId = step.id;
        
        switch(step.type) {
            case 'single-choice':
                const selectedOption = step.options.find(opt => 
                    this.selectedAnswers[stepId] === opt.id
                );
                return selectedOption?.next;
                
            case 'yes-no':
                const answer = this.selectedAnswers[stepId];
                return answer === 'yes' ? step.yes : step.no;
                
            case 'checklist':
            case 'emergency-checklist':
                return step.next;
                
            case 'step-by-step':
                return step.next;
                
            default:
                return step.next;
        }
    }
    
    showSolution(solutionId) {
        const category = this.currentSession.category;
        const solution = category.solutions[solutionId];
        
        if (!solution) {
            this.showError('Lösung nicht gefunden: ' + solutionId);
            return;
        }
        
        this.renderSolution(solution);
        this.showScreen('solution');
    }
    
    renderSolution(solution) {
        let html = `
            <div class="max-w-4xl mx-auto">
                <div class="solution-card ${solution.severity ? 'solution-' + solution.severity : ''}">
                    <div class="flex items-center mb-4">
                        <i class="fas fa-check-circle text-2xl text-green-600 mr-3"></i>
                        <h2 class="text-2xl font-bold text-gray-900">${solution.title}</h2>
                    </div>
                    
                    ${solution.message ? `<p class="text-gray-700 mb-6">${solution.message}</p>` : ''}
        `;
        
        if (solution.type === 'step-by-step') {
            html += '<div class="space-y-4 mb-6">';
            solution.steps.forEach((step, index) => {
                html += `
                    <div class="bg-white border border-gray-200 rounded-lg p-4">
                        <div class="flex items-start">
                            <div class="step-indicator completed mr-4">${index + 1}</div>
                            <div class="flex-1">
                                <h4 class="font-semibold text-gray-900 mb-2">${step.title}</h4>
                                <p class="text-gray-700">${step.content}</p>
                                ${step.warning ? `<p class="text-sm text-orange-600 mt-2"><i class="fas fa-exclamation-triangle mr-1"></i>${step.warning}</p>` : ''}
                            </div>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        if (solution.contacts) {
            html += `
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h4 class="font-semibold text-blue-900 mb-3">Kontakt-Informationen:</h4>
                    <div class="space-y-2">
            `;
            
            solution.contacts.forEach(contact => {
                html += `
                    <div class="flex items-center justify-between bg-white rounded-lg p-3">
                        <div>
                            <p class="font-medium text-gray-900">${contact.name}</p>
                            <p class="text-sm text-gray-600">${contact.hours || contact.available || ''}</p>
                        </div>
                        <a href="tel:${contact.phone}" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
                            <i class="fas fa-phone mr-2"></i>${contact.phone}
                        </a>
                    </div>
                `;
            });
            
            html += '</div></div>';
        }
        
        html += `
                    <div class="flex gap-4">
                        <button onclick="troubleshootingEngine.goHome()" 
                                class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-medium">
                            <i class="fas fa-home mr-2"></i>Zur Startseite
                        </button>
                        <button onclick="troubleshootingEngine.startNew()" 
                                class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium">
                            <i class="fas fa-plus mr-2"></i>Neue Diagnose
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        this.solutionScreen.innerHTML = html;
        this.solutionScreen.classList.add('fade-in');
    }
    
    canProceed() {
        const step = this.currentStep;
        if (!step) return false;
        
        switch(step.type) {
            case 'single-choice':
                return this.selectedAnswers[step.id] !== undefined;
            case 'yes-no':
                return this.selectedAnswers[step.id] !== undefined;
            case 'multiple-choice':
                return Object.keys(this.selectedAnswers).some(key => 
                    key.startsWith(step.id) && this.selectedAnswers[key]
                );
            case 'checklist':
            case 'emergency-checklist':
                // Check if all critical items are checked
                const criticalItems = step.items.filter(item => item.critical);
                return criticalItems.every(item => 
                    this.selectedAnswers[`${step.id}_${item.id}`] === true
                );
            case 'step-by-step':
                return true; // Can always proceed from step-by-step
            default:
                return true;
        }
    }
    
    updateNavigationButtons() {
        const canProceed = this.canProceed();
        
        this.nextBtn.disabled = !canProceed;
        this.nextBtn.classList.toggle('opacity-50', !canProceed);
        this.nextBtn.classList.toggle('cursor-not-allowed', !canProceed);
        
        this.prevBtn.disabled = this.history.length === 0;
        this.prevBtn.classList.toggle('opacity-50', this.history.length === 0);
    }
    
    previousStep() {
        if (this.history.length === 0) return;
        
        const previousState = this.history.pop();
        this.currentStep = previousState.step;
        this.selectedAnswers = previousState.answers;
        
        this.renderCurrentStep();
        this.updateProgress();
    }
    
    goBack() {
        if (this.history.length > 0) {
            this.previousStep();
        } else {
            this.goHome();
        }
    }
    
    goHome() {
        this.currentSession = null;
        this.history = [];
        this.selectedAnswers = {};
        
        // Clear URL parameters
        const url = new URL(window.location);
        url.search = '';
        window.history.pushState({}, '', url.toString());
        
        this.showScreen('welcome');
        this.updateBreadcrumb('Startseite');
    }
    
    startNew() {
        this.goHome();
    }
    
    updateProgress() {
        if (!this.currentSession) return;
        
        const totalSteps = 5; // Estimated total steps
        const currentStepNumber = this.history.length + 1;
        const progress = Math.min((currentStepNumber / totalSteps) * 100, 100);
        
        this.progressBar.style.width = `${progress}%`;
        this.progressText.textContent = `Schritt ${currentStepNumber} von ${totalSteps}`;
    }
    
    updateBreadcrumb(text = null) {
        if (!this.breadcrumb) return;
        
        let breadcrumbText = 'Startseite';
        
        if (this.currentSession) {
            breadcrumbText += ` > ${this.currentSession.category.title}`;
            if (text) {
                breadcrumbText += ` > ${text}`;
            }
        } else if (text) {
            breadcrumbText = text;
        }
        
        this.breadcrumb.innerHTML = `
            <i class="fas fa-home mr-2"></i>
            <span>${breadcrumbText}</span>
        `;
    }
    
    showEmergencyContacts() {
        const html = `
            <div class="max-w-2xl mx-auto">
                <div class="text-center mb-8">
                    <div class="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-phone text-red-600 text-3xl"></i>
                    </div>
                    <h2 class="text-3xl font-bold text-gray-900 mb-2">Notfall-Kontakte</h2>
                    <p class="text-lg text-gray-600">Direkter Kontakt für dringende Probleme</p>
                </div>
                
                <div class="space-y-4">
                    <div class="bg-red-50 border border-red-200 rounded-xl p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <h3 class="font-bold text-red-900">Gas-Notfall</h3>
                                <p class="text-red-700">Bei Gasgeruch oder Gas-Lecks</p>
                                <p class="text-sm text-red-600">24/7 verfügbar</p>
                            </div>
                            <a href="tel:112" class="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold text-lg">
                                112
                            </a>
                        </div>
                    </div>
                    
                    <div class="bg-blue-50 border border-blue-200 rounded-xl p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <h3 class="font-bold text-blue-900">Truckshop Service</h3>
                                <p class="text-blue-700">Technischer Support & Beratung</p>
                                <p class="text-sm text-blue-600">Mo-Fr: 8-18 Uhr, Sa: 9-14 Uhr</p>
                            </div>
                            <a href="tel:+4912345678" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold">
                                Anrufen
                            </a>
                        </div>
                    </div>
                </div>
                
                <div class="mt-8 text-center">
                    <button onclick="troubleshootingEngine.goHome()" 
                            class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium">
                        <i class="fas fa-arrow-left mr-2"></i>Zurück zur Startseite
                    </button>
                </div>
            </div>
        `;
        
        this.solutionScreen.innerHTML = html;
        this.showScreen('solution');
    }
    
    showManuals() {
        // Placeholder for manuals functionality
        this.showToast('Bedienungsanleitungen werden bald verfügbar sein', 'info');
    }
    
    showError(message) {
        this.showToast(message, 'error');
    }
    
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `message-toast ${type}`;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#dc2626' : type === 'success' ? '#16a34a' : '#1e40af'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 9999;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            max-width: 400px;
            word-wrap: break-word;
        `;
        toast.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : type === 'success' ? 'check-circle' : 'info-circle'} mr-3"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 5000);
    }
}

// Initialize the troubleshooting engine
let troubleshootingEngine;

document.addEventListener('DOMContentLoaded', () => {
    // Wait for all scripts to load
    setTimeout(() => {
        try {
            troubleshootingEngine = new TroubleshootingEngine();
            console.log('TroubleshootingEngine initialized successfully');
        } catch (error) {
            console.error('Error initializing TroubleshootingEngine:', error);
            // Show user-friendly error
            const errorDiv = document.createElement('div');
            errorDiv.style.cssText = `
                position: fixed;
                top: 20px;
                left: 20px;
                right: 20px;
                background: #dc2626;
                color: white;
                padding: 15px;
                border-radius: 8px;
                z-index: 9999;
                text-align: center;
            `;
            errorDiv.innerHTML = `
                <strong>Fehler beim Laden der App.</strong><br>
                Bitte laden Sie die Seite neu (F5 oder Strg+R).
            `;
            document.body.appendChild(errorDiv);
        }
    }, 500);
});

// Global functions for HTML onclick handlers
function startTroubleshooting(categoryId) {
    if (!troubleshootingEngine) {
        console.error('TroubleshootingEngine not initialized');
        alert('App wird geladen... Bitte warten Sie einen Moment und versuchen Sie es erneut.');
        return;
    }
    try {
        troubleshootingEngine.startTroubleshooting(categoryId);
    } catch (error) {
        console.error('Error in startTroubleshooting:', error);
        alert('Ein Fehler ist aufgetreten. Bitte laden Sie die Seite neu (F5).');
    }
}

function showEmergencyContacts() {
    if (!troubleshootingEngine) {
        console.error('TroubleshootingEngine not initialized');
        return;
    }
    try {
        troubleshootingEngine.showEmergencyContacts();
    } catch (error) {
        console.error('Error in showEmergencyContacts:', error);
    }
}

function showManuals() {
    if (!troubleshootingEngine) {
        console.error('TroubleshootingEngine not initialized');
        return;
    }
    try {
        troubleshootingEngine.showManuals();
    } catch (error) {
        console.error('Error in showManuals:', error);
    }
}
