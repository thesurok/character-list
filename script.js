// Function to collect all form data
function collectFormData() {
    const data = {};

    // Basic character info
    data.characterName = document.getElementById('characterName').value;
    data.classLevel = document.getElementById('classLevel').value;
    data.background = document.getElementById('background').value;
    data.playerName = document.getElementById('playerName').value;
    data.race = document.getElementById('race').value;
    data.alignment = document.getElementById('alignment').value;
    data.experience = parseInt(document.getElementById('experience').value) || 0;

    // Ability scores
    data.abilities = {
        strength: parseInt(document.getElementById('strength').value) || 10,
        dexterity: parseInt(document.getElementById('dexterity').value) || 10,
        constitution: parseInt(document.getElementById('constitution').value) || 10,
        intelligence: parseInt(document.getElementById('intelligence').value) || 10,
        wisdom: parseInt(document.getElementById('wisdom').value) || 10,
        charisma: parseInt(document.getElementById('charisma').value) || 10
    };

    // Proficiency bonus
    data.proficiencyBonus = parseInt(document.getElementById('proficiencyBonus').value) || 0;

    // Saving throws
    data.savingThrows = {
        strength: {
            proficient: document.getElementById('strSave').checked,
            value: parseInt(document.getElementById('strSaveValue').value) || 0,
            manualOverride: manualOverrides.savingThrows.has('str')
        },
        dexterity: {
            proficient: document.getElementById('dexSave').checked,
            value: parseInt(document.getElementById('dexSaveValue').value) || 0,
            manualOverride: manualOverrides.savingThrows.has('dex')
        },
        constitution: {
            proficient: document.getElementById('conSave').checked,
            value: parseInt(document.getElementById('conSaveValue').value) || 0,
            manualOverride: manualOverrides.savingThrows.has('con')
        },
        intelligence: {
            proficient: document.getElementById('intSave').checked,
            value: parseInt(document.getElementById('intSaveValue').value) || 0,
            manualOverride: manualOverrides.savingThrows.has('int')
        },
        wisdom: {
            proficient: document.getElementById('wisSave').checked,
            value: parseInt(document.getElementById('wisSaveValue').value) || 0,
            manualOverride: manualOverrides.savingThrows.has('wis')
        },
        charisma: {
            proficient: document.getElementById('chaSave').checked,
            value: parseInt(document.getElementById('chaSaveValue').value) || 0,
            manualOverride: manualOverrides.savingThrows.has('cha')
        }
    };

    // Skills
    data.skills = {};
    const skillIds = ['acrobatics', 'animalHandling', 'arcana', 'athletics', 'deception', 'history', 'insight', 'intimidation', 'investigation', 'medicine', 'nature', 'perception', 'performance', 'persuasion', 'religion', 'sleightOfHand', 'stealth', 'survival'];

    skillIds.forEach(skill => {
        data.skills[skill] = {
            proficient: document.getElementById(skill).checked,
            value: parseInt(document.getElementById(skill + 'Value').value) || 0,
            manualOverride: manualOverrides.skills.has(skill)
        };
    });

    // Combat stats
    data.combat = {
        armorClass: parseInt(document.getElementById('armorClass').value) || 10,
        initiative: parseInt(document.getElementById('initiative').value) || 0,
        speed: parseInt(document.getElementById('speed').value) || 30,
        maxHitPoints: parseInt(document.getElementById('maxHitPoints').value) || 1,
        currentHitPoints: parseInt(document.getElementById('currentHitPoints').value) || 1,
        tempHitPoints: parseInt(document.getElementById('tempHitPoints').value) || 0
    };

    // Attacks
    data.attacks = [
        {
            name: document.getElementById('attack1Name').value,
            bonus: document.getElementById('attack1Bonus').value,
            damage: document.getElementById('attack1Damage').value
        },
        {
            name: document.getElementById('attack2Name').value,
            bonus: document.getElementById('attack2Bonus').value,
            damage: document.getElementById('attack2Damage').value
        },
        {
            name: document.getElementById('attack3Name').value,
            bonus: document.getElementById('attack3Bonus').value,
            damage: document.getElementById('attack3Damage').value
        }
    ];

    // Character details
    data.personalityTraits = document.getElementById('personalityTraits').value;
    data.ideals = document.getElementById('ideals').value;
    data.bonds = document.getElementById('bonds').value;
    data.flaws = document.getElementById('flaws').value;
    data.otherSkills = document.getElementById('otherSkills').value;

    // Death saving throws
    data.deathSaves = {
        successes: [
            document.getElementById('deathSaveSuccess1').checked,
            document.getElementById('deathSaveSuccess2').checked,
            document.getElementById('deathSaveSuccess3').checked
        ],
        failures: [
            document.getElementById('deathSaveFailure1').checked,
            document.getElementById('deathSaveFailure2').checked,
            document.getElementById('deathSaveFailure3').checked
        ]
    };

    // Combat stats
    data.combatStats = {
        hitDice: document.getElementById('hitDice').value,
        passiveWisdom: parseInt(document.getElementById('passiveWisdom').value) || 10
    };

    // Money
    data.money = {
        copper: parseInt(document.getElementById('copperCoins').value) || 0,
        silver: parseInt(document.getElementById('silverCoins').value) || 0,
        electrum: parseInt(document.getElementById('electrumCoins').value) || 0,
        gold: parseInt(document.getElementById('goldCoins').value) || 0,
        platinum: parseInt(document.getElementById('platinumCoins').value) || 0
    };

    // Inventory
    data.inventory = document.getElementById('inventory').value;

    return data;
}

// Function to populate form from data
function populateForm(data) {
    // Basic character info
    document.getElementById('characterName').value = data.characterName || '';
    document.getElementById('classLevel').value = data.classLevel || '';
    document.getElementById('background').value = data.background || '';
    document.getElementById('playerName').value = data.playerName || '';
    document.getElementById('race').value = data.race || '';
    document.getElementById('alignment').value = data.alignment || '';
    document.getElementById('experience').value = data.experience || 0;

    // Ability scores
    if (data.abilities) {
        document.getElementById('strength').value = data.abilities.strength || 10;
        document.getElementById('dexterity').value = data.abilities.dexterity || 10;
        document.getElementById('constitution').value = data.abilities.constitution || 10;
        document.getElementById('intelligence').value = data.abilities.intelligence || 10;
        document.getElementById('wisdom').value = data.abilities.wisdom || 10;
        document.getElementById('charisma').value = data.abilities.charisma || 10;
    }

    // Proficiency bonus
    document.getElementById('proficiencyBonus').value = data.proficiencyBonus || 0;

    // Saving throws
    if (data.savingThrows) {
        const saveMap = {
            'strength': 'str',
            'dexterity': 'dex',
            'constitution': 'con',
            'intelligence': 'int',
            'wisdom': 'wis',
            'charisma': 'cha'
        };

        Object.keys(saveMap).forEach(ability => {
            const saveShort = saveMap[ability];
            const saveData = data.savingThrows[ability];

            if (saveData) {
                document.getElementById(saveShort + 'Save').checked = saveData.proficient || false;
                document.getElementById(saveShort + 'SaveValue').value = saveData.value || 0;

                // Restore manual override state
                if (saveData.manualOverride) {
                    manualOverrides.savingThrows.add(saveShort);
                    const valueInput = document.getElementById(saveShort + 'SaveValue');
                    const overrideBtn = valueInput.nextElementSibling;
                    valueInput.readOnly = false;
                    overrideBtn.classList.add('active');
                    overrideBtn.title = 'Вимкнути ручний ввід (повернутися до автоматичного розрахунку)';
                }
            }
        });
    }

    // Skills
    if (data.skills) {
        const skillIds = ['acrobatics', 'animalHandling', 'arcana', 'athletics', 'deception', 'history', 'insight', 'intimidation', 'investigation', 'medicine', 'nature', 'perception', 'performance', 'persuasion', 'religion', 'sleightOfHand', 'stealth', 'survival'];

        skillIds.forEach(skill => {
            const skillData = data.skills[skill];
            if (skillData) {
                document.getElementById(skill).checked = skillData.proficient || false;
                document.getElementById(skill + 'Value').value = skillData.value || 0;

                // Restore manual override state
                if (skillData.manualOverride) {
                    manualOverrides.skills.add(skill);
                    const valueInput = document.getElementById(skill + 'Value');
                    const overrideBtn = valueInput.nextElementSibling;
                    valueInput.readOnly = false;
                    valueInput.classList.add('manual-override');
                    overrideBtn.classList.add('active');
                    overrideBtn.title = 'Вимкнути ручний ввід (повернутися до автоматичного розрахунку)';
                }
            }
        });
    }

    // Combat stats
    if (data.combat) {
        document.getElementById('armorClass').value = data.combat.armorClass || 10;
        document.getElementById('initiative').value = data.combat.initiative || 0;
        document.getElementById('speed').value = data.combat.speed || 30;
        document.getElementById('maxHitPoints').value = data.combat.maxHitPoints || 1;
        document.getElementById('currentHitPoints').value = data.combat.currentHitPoints || 1;
        document.getElementById('tempHitPoints').value = data.combat.tempHitPoints || 0;
    }

    // Attacks
    if (data.attacks && data.attacks.length > 0) {
        document.getElementById('attack1Name').value = data.attacks[0]?.name || '';
        document.getElementById('attack1Bonus').value = data.attacks[0]?.bonus || '';
        document.getElementById('attack1Damage').value = data.attacks[0]?.damage || '';

        if (data.attacks.length > 1) {
            document.getElementById('attack2Name').value = data.attacks[1]?.name || '';
            document.getElementById('attack2Bonus').value = data.attacks[1]?.bonus || '';
            document.getElementById('attack2Damage').value = data.attacks[1]?.damage || '';
        }

        if (data.attacks.length > 2) {
            document.getElementById('attack3Name').value = data.attacks[2]?.name || '';
            document.getElementById('attack3Bonus').value = data.attacks[2]?.bonus || '';
            document.getElementById('attack3Damage').value = data.attacks[2]?.damage || '';
        }
    }

    // Character details
    document.getElementById('personalityTraits').value = data.personalityTraits || '';
    document.getElementById('ideals').value = data.ideals || '';
    document.getElementById('bonds').value = data.bonds || '';
    document.getElementById('flaws').value = data.flaws || '';
    document.getElementById('otherSkills').value = data.otherSkills || '';

    // Death saving throws
    if (data.deathSaves) {
        document.getElementById('deathSaveSuccess1').checked = data.deathSaves.successes?.[0] || false;
        document.getElementById('deathSaveSuccess2').checked = data.deathSaves.successes?.[1] || false;
        document.getElementById('deathSaveSuccess3').checked = data.deathSaves.successes?.[2] || false;
        document.getElementById('deathSaveFailure1').checked = data.deathSaves.failures?.[0] || false;
        document.getElementById('deathSaveFailure2').checked = data.deathSaves.failures?.[1] || false;
        document.getElementById('deathSaveFailure3').checked = data.deathSaves.failures?.[2] || false;
    }

    // Combat stats
    if (data.combatStats) {
        document.getElementById('hitDice').value = data.combatStats.hitDice || '';
        document.getElementById('passiveWisdom').value = data.combatStats.passiveWisdom || 10;
    }

    // Money
    if (data.money) {
        document.getElementById('copperCoins').value = data.money.copper || 0;
        document.getElementById('silverCoins').value = data.money.silver || 0;
        document.getElementById('electrumCoins').value = data.money.electrum || 0;
        document.getElementById('goldCoins').value = data.money.gold || 0;
        document.getElementById('platinumCoins').value = data.money.platinum || 0;
    }

    // Inventory
    document.getElementById('inventory').value = data.inventory || '';

    // Update all ability modifiers after populating form
    updateAllModifiers();
}

// Export character data to JSON
function exportJSON() {
    const data = collectFormData();
    const jsonString = JSON.stringify(data, null, 2);

    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = (data.characterName || 'character') + '_sheet.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Import character data from JSON
function importJSON(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = JSON.parse(e.target.result);
            populateForm(data);
            alert('Персонаж успішно завантажений!');
        } catch (error) {
            alert('Помилка при завантаженні файлу: ' + error.message);
        }
    };
    reader.readAsText(file);
}

// Toggle JSON import textarea
function toggleJSONImport() {
    const importSection = document.getElementById('jsonImportSection');
    if (importSection.style.display === 'none' || importSection.style.display === '') {
        importSection.style.display = 'block';
        document.getElementById('jsonImportTextarea').focus();
    } else {
        importSection.style.display = 'none';
        document.getElementById('jsonImportTextarea').value = '';
    }
}

// Import JSON from textarea
function importFromTextarea() {
    const textarea = document.getElementById('jsonImportTextarea');
    const jsonText = textarea.value.trim();

    if (!jsonText) {
        alert('Введіть JSON дані персонажа в текстове поле!');
        return;
    }

    try {
        const data = JSON.parse(jsonText);
        populateForm(data);
        alert('Персонаж успішно завантажений!');

        // Clear and hide the textarea
        textarea.value = '';
        document.getElementById('jsonImportSection').style.display = 'none';
    } catch (parseError) {
        alert('Помилка: Введені дані не є валідним JSON форматом.\nПереконайтеся, що ви вставили правильні дані персонажа.');
    }
}

// Cancel JSON import
function cancelJSONImport() {
    document.getElementById('jsonImportTextarea').value = '';
    document.getElementById('jsonImportSection').style.display = 'none';
}

// Clear all form data
function clearAll() {
    if (confirm('Ви впевнені, що хочете очистити всі дані?')) {
        document.querySelectorAll('input, textarea').forEach(element => {
            if (element.type === 'checkbox') {
                element.checked = false;
            } else {
                element.value = '';
            }
        });

        // Clear manual overrides
        manualOverrides.skills.clear();
        manualOverrides.savingThrows.clear();

        // Reset all override buttons and input styles
        document.querySelectorAll('.override-btn').forEach(btn => {
            btn.classList.remove('active');
            btn.title = 'Увімкнути ручний ввід';
        });

        // Make all skill and saving throw inputs read-only again
        document.querySelectorAll('#strengthValue, #dexterityValue, #constitutionValue, #intelligenceValue, #wisdomValue, #charismaValue').forEach(input => {
            input.readOnly = true;
        });
        document.querySelectorAll('[id$="Value"]').forEach(input => {
            if (input.id.includes('Save') || input.id.includes('Value')) {
                input.readOnly = true;
            }
        });
    }
}

// Function to calculate ability modifier
function calculateModifier(abilityScore) {
    if (!abilityScore || abilityScore < 1) return 0;
    return Math.floor((abilityScore - 10) / 2);
}

// Function to get ability modifier for a skill
function getSkillAbilityModifier(skillName) {
    const skillAbilityMap = {
        'acrobatics': 'dexterity',
        'animalHandling': 'wisdom',
        'arcana': 'intelligence',
        'athletics': 'strength',
        'deception': 'charisma',
        'history': 'intelligence',
        'insight': 'wisdom',
        'intimidation': 'charisma',
        'investigation': 'intelligence',
        'medicine': 'wisdom',
        'nature': 'intelligence',
        'perception': 'wisdom',
        'performance': 'charisma',
        'persuasion': 'charisma',
        'religion': 'intelligence',
        'sleightOfHand': 'dexterity',
        'stealth': 'dexterity',
        'survival': 'wisdom'
    };

    const abilityName = skillAbilityMap[skillName];
    if (!abilityName) return 0;

    const abilityScore = parseInt(document.getElementById(abilityName).value) || 10;
    return calculateModifier(abilityScore);
}

// Function to calculate skill value
function calculateSkillValue(skillName) {
    const abilityModifier = getSkillAbilityModifier(skillName);
    const isProficient = document.getElementById(skillName).checked;
    const proficiencyBonus = parseInt(document.getElementById('proficiencyBonus').value) || 0;

    return abilityModifier + (isProficient ? proficiencyBonus : 0);
}

// Function to update all skill values
function updateAllSkillValues() {
    const skillIds = ['acrobatics', 'animalHandling', 'arcana', 'athletics', 'deception', 'history', 'insight', 'intimidation', 'investigation', 'medicine', 'nature', 'perception', 'performance', 'persuasion', 'religion', 'sleightOfHand', 'stealth', 'survival'];

    skillIds.forEach(skill => {
        // Only update if not manually overridden
        if (!manualOverrides.skills.has(skill)) {
            const valueElement = document.getElementById(skill + 'Value');
            if (valueElement) {
                valueElement.value = calculateSkillValue(skill);
            }
        }
    });
}

// Function to calculate saving throw value
function calculateSavingThrowValue(abilityName) {
    const abilityScore = parseInt(document.getElementById(abilityName).value) || 10;
    const abilityModifier = calculateModifier(abilityScore);
    const isProficient = document.getElementById(abilityName.substring(0, 3) + 'Save').checked;
    const proficiencyBonus = parseInt(document.getElementById('proficiencyBonus').value) || 0;

    return abilityModifier + (isProficient ? proficiencyBonus : 0);
}

// Function to update all saving throw values
function updateAllSavingThrowValues() {
    const abilities = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
    const saveMap = {
        'strength': 'str',
        'dexterity': 'dex',
        'constitution': 'con',
        'intelligence': 'int',
        'wisdom': 'wis',
        'charisma': 'cha'
    };

    abilities.forEach(ability => {
        const saveShort = saveMap[ability];
        // Only update if not manually overridden
        if (!manualOverrides.savingThrows.has(saveShort)) {
            const saveValueElement = document.getElementById(saveShort + 'SaveValue');
            if (saveValueElement) {
                saveValueElement.value = calculateSavingThrowValue(ability);
            }
        }
    });
}

// Function to update modifier display
function updateModifier(abilityName) {
    const input = document.getElementById(abilityName);
    const modifierElement = document.getElementById(abilityName + 'Mod');

    if (input && modifierElement) {
        const score = parseInt(input.value) || 10;
        const modifier = calculateModifier(score);
        modifierElement.textContent = modifier >= 0 ? `+${modifier}` : `${modifier}`;
    }

    // Update all skills and saving throws when ability scores change
    updateAllSkillValues();
    updateAllSavingThrowValues();
}

// Function to update all modifiers
function updateAllModifiers() {
    const abilities = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
    abilities.forEach(ability => updateModifier(ability));
    updateAllSkillValues();
    updateAllSavingThrowValues();
}

// Function to handle proficiency bonus changes
function onProficiencyBonusChange() {
    updateAllSkillValues();
    updateAllSavingThrowValues();
}

// Function to handle skill proficiency changes
function onSkillProficiencyChange(skillName) {
    // Only update if not manually overridden
    if (!manualOverrides.skills.has(skillName)) {
        const valueElement = document.getElementById(skillName + 'Value');
        if (valueElement) {
            valueElement.value = calculateSkillValue(skillName);
        }
    }
}

// Function to handle saving throw proficiency changes
function onSavingThrowProficiencyChange(abilityName) {
    const saveMap = {
        'strength': 'str',
        'dexterity': 'dex',
        'constitution': 'con',
        'intelligence': 'int',
        'wisdom': 'wis',
        'charisma': 'cha'
    };

    const saveShort = saveMap[abilityName];
    // Only update if not manually overridden
    if (!manualOverrides.savingThrows.has(saveShort)) {
        const saveValueElement = document.getElementById(saveShort + 'SaveValue');
        if (saveValueElement) {
            saveValueElement.value = calculateSavingThrowValue(abilityName);
        }
    }
}

// Auto-save functionality
function autoSave() {
    const data = collectFormData();
    localStorage.setItem('dndCharacterSheet', JSON.stringify(data));
}

// Auto-load functionality
function autoLoad() {
    const savedData = localStorage.getItem('dndCharacterSheet');
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            populateForm(data);
            updateAllModifiers(); // Update modifiers after loading
        } catch (error) {
            console.error('Error loading saved data:', error);
        }
    }
}

// Add event listeners for auto-save
document.addEventListener('DOMContentLoaded', function () {
    // Load saved data
    autoLoad();

    // Add auto-save event listeners
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', autoSave);
        input.addEventListener('change', autoSave);
    });

    // Add proficiency bonus change listener
    const proficiencyBonusInput = document.getElementById('proficiencyBonus');
    if (proficiencyBonusInput) {
        proficiencyBonusInput.addEventListener('input', onProficiencyBonusChange);
        proficiencyBonusInput.addEventListener('change', onProficiencyBonusChange);
    }

    // Add skill proficiency change listeners
    const skillIds = ['acrobatics', 'animalHandling', 'arcana', 'athletics', 'deception', 'history', 'insight', 'intimidation', 'investigation', 'medicine', 'nature', 'perception', 'performance', 'persuasion', 'religion', 'sleightOfHand', 'stealth', 'survival'];
    skillIds.forEach(skill => {
        const checkbox = document.getElementById(skill);
        if (checkbox) {
            checkbox.addEventListener('change', () => onSkillProficiencyChange(skill));
        }
    });

    // Add saving throw proficiency change listeners
    const abilities = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];
    abilities.forEach(ability => {
        const saveMap = {
            'strength': 'str',
            'dexterity': 'dex',
            'constitution': 'con',
            'intelligence': 'int',
            'wisdom': 'wis',
            'charisma': 'cha'
        };
        const checkbox = document.getElementById(saveMap[ability] + 'Save');
        if (checkbox) {
            checkbox.addEventListener('change', () => onSavingThrowProficiencyChange(ability));
        }
    });

    // Initialize modifiers and calculations
    updateAllModifiers();
});

// Generate AI prompt for random character creation
function generateRandomCharacterPrompt() {
    const prompt = `Generate a creative and unique D&D 5e character concept. Be imaginative with:
- Race (any official D&D race)
- Class and level (1-20)
- Background
- Personality, ideals, bonds, and flaws
- Equipment and starting gold appropriate for the level
- Ability scores that make sense for the class/race combination
- Skills and proficiencies that fit the character concept

Create an interesting backstory and ensure all mechanical aspects follow D&D 5e rules.

Use this exact JSON format for the output:

{
  "characterName": "Character Name Here",
  "classLevel": "Class Level (e.g., 'Fighter 3')",
  "background": "Background (e.g., 'Soldier', 'Noble')",
  "playerName": "Player Name",
  "race": "Race (e.g., 'Human', 'Elf', 'Dwarf')",
  "alignment": "Alignment (e.g., 'Lawful Good', 'Chaotic Neutral')",
  "experience": 0,
  "abilities": {
    "strength": 10,
    "dexterity": 10,
    "constitution": 10,
    "intelligence": 10,
    "wisdom": 10,
    "charisma": 10
  },
  "proficiencyBonus": 2,
  "savingThrows": {
    "strength": { "proficient": false, "value": 0 },
    "dexterity": { "proficient": false, "value": 0 },
    "constitution": { "proficient": false, "value": 0 },
    "intelligence": { "proficient": false, "value": 0 },
    "wisdom": { "proficient": false, "value": 0 },
    "charisma": { "proficient": false, "value": 0 }
  },
  "skills": {
    "acrobatics": { "proficient": false, "value": 0 },
    "animalHandling": { "proficient": false, "value": 0 },
    "arcana": { "proficient": false, "value": 0 },
    "athletics": { "proficient": false, "value": 0 },
    "deception": { "proficient": false, "value": 0 },
    "history": { "proficient": false, "value": 0 },
    "insight": { "proficient": false, "value": 0 },
    "intimidation": { "proficient": false, "value": 0 },
    "investigation": { "proficient": false, "value": 0 },
    "medicine": { "proficient": false, "value": 0 },
    "nature": { "proficient": false, "value": 0 },
    "perception": { "proficient": false, "value": 0 },
    "performance": { "proficient": false, "value": 0 },
    "persuasion": { "proficient": false, "value": 0 },
    "religion": { "proficient": false, "value": 0 },
    "sleightOfHand": { "proficient": false, "value": 0 },
    "stealth": { "proficient": false, "value": 0 },
    "survival": { "proficient": false, "value": 0 }
  },
  "combat": {
    "armorClass": 10,
    "initiative": 0,
    "speed": 30,
    "maxHitPoints": 1,
    "currentHitPoints": 1,
    "tempHitPoints": 0
  },
  "attacks": [
    { "name": "Attack Name", "bonus": "+0", "damage": "1d6" },
    { "name": "", "bonus": "", "damage": "" },
    { "name": "", "bonus": "", "damage": "" }
  ],
  "personalityTraits": "Describe personality traits here",
  "ideals": "Describe character ideals here",
  "bonds": "Describe character bonds here",
  "flaws": "Describe character flaws here",
  "otherSkills": "List other proficiencies and languages here",
  "money": {
    "copper": 0,
    "silver": 0,
    "electrum": 0,
    "gold": 0,
    "platinum": 0
  },
  "inventory": "List equipment and items here"
}

Provide only the JSON data, ready to copy and import.`;

    // Copy to clipboard
    navigator.clipboard.writeText(prompt).then(() => {
        alert('Промпт для генерації випадкового персонажа скопійовано в буфер обміну!');
    }).catch(() => {
        // Fallback: show prompt in a modal/alert for manual copying
        const textarea = document.createElement('textarea');
        textarea.value = prompt;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('Промпт для генерації випадкового персонажа скопійовано в буфер обміну!');
    });
}

// Export current character sheet as JSON
function exportCurrentCharacterJSON() {
    const data = collectFormData();

    if (!data.characterName || data.characterName.trim() === '') {
        const confirmExport = confirm('Ім\'я персонажа не вказано. Продовжити експорт?');
        if (!confirmExport) return;
    }

    const jsonString = JSON.stringify(data, null, 2);

    // Copy to clipboard
    navigator.clipboard.writeText(jsonString).then(() => {
        alert('JSON дані поточного персонажа скопійовано в буфер обміну!');
    }).catch(() => {
        // Fallback: show JSON in a modal for manual copying
        const textarea = document.createElement('textarea');
        textarea.value = jsonString;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('JSON дані поточного персонажа скопійовано в буфер обміну!');
    });
}

// Generate JSON format prompt only
function generateJSONFormatPrompt() {
    const prompt = `Convert the character data to this exact JSON format for D&D character sheet import:

{
  "characterName": "Character Name Here",
  "classLevel": "Class Level (e.g., 'Fighter 3')",
  "background": "Background (e.g., 'Soldier', 'Noble')",
  "playerName": "Player Name",
  "race": "Race (e.g., 'Human', 'Elf', 'Dwarf')",
  "alignment": "Alignment (e.g., 'Lawful Good', 'Chaotic Neutral')",
  "experience": 0,
  "abilities": {
    "strength": 10,
    "dexterity": 10,
    "constitution": 10,
    "intelligence": 10,
    "wisdom": 10,
    "charisma": 10
  },
  "proficiencyBonus": 2,
  "savingThrows": {
    "strength": { "proficient": false, "value": 0 },
    "dexterity": { "proficient": false, "value": 0 },
    "constitution": { "proficient": false, "value": 0 },
    "intelligence": { "proficient": false, "value": 0 },
    "wisdom": { "proficient": false, "value": 0 },
    "charisma": { "proficient": false, "value": 0 }
  },
  "skills": {
    "acrobatics": { "proficient": false, "value": 0 },
    "animalHandling": { "proficient": false, "value": 0 },
    "arcana": { "proficient": false, "value": 0 },
    "athletics": { "proficient": false, "value": 0 },
    "deception": { "proficient": false, "value": 0 },
    "history": { "proficient": false, "value": 0 },
    "insight": { "proficient": false, "value": 0 },
    "intimidation": { "proficient": false, "value": 0 },
    "investigation": { "proficient": false, "value": 0 },
    "medicine": { "proficient": false, "value": 0 },
    "nature": { "proficient": false, "value": 0 },
    "perception": { "proficient": false, "value": 0 },
    "performance": { "proficient": false, "value": 0 },
    "persuasion": { "proficient": false, "value": 0 },
    "religion": { "proficient": false, "value": 0 },
    "sleightOfHand": { "proficient": false, "value": 0 },
    "stealth": { "proficient": false, "value": 0 },
    "survival": { "proficient": false, "value": 0 }
  },
  "combat": {
    "armorClass": 10,
    "initiative": 0,
    "speed": 30,
    "maxHitPoints": 1,
    "currentHitPoints": 1,
    "tempHitPoints": 0
  },
  "attacks": [
    { "name": "Attack Name", "bonus": "+0", "damage": "1d6" },
    { "name": "", "bonus": "", "damage": "" },
    { "name": "", "bonus": "", "damage": "" }
  ],
  "personalityTraits": "Describe personality traits here",
  "ideals": "Describe character ideals here",
  "bonds": "Describe character bonds here",
  "flaws": "Describe character flaws here",
  "otherSkills": "List other proficiencies and languages here",
  "money": {
    "copper": 0,
    "silver": 0,
    "electrum": 0,
    "gold": 0,
    "platinum": 0
  },
  "inventory": "List equipment and items here"
}

Important rules:
- Ability scores: 8-18 for starting characters
- Proficiency bonus: 2 (levels 1-4), 3 (levels 5-8), 4 (levels 9-12), 5 (levels 13-16), 6 (levels 17-20)
- Mark saving throws and skills as proficient based on class/background
- Calculate skill/save values: ability modifier + proficiency bonus (if proficient)
- Ability modifier = floor((ability score - 10) / 2)

Please provide ONLY the valid JSON data, ready for direct import.`;

    // Copy to clipboard
    navigator.clipboard.writeText(prompt).then(() => {
        alert('Промпт для JSON формату скопійовано в буфер обміну!');
    }).catch(() => {
        // Fallback: show prompt in a modal/alert for manual copying
        const textarea = document.createElement('textarea');
        textarea.value = prompt;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('Промпт для JSON формату скопійовано в буфер обміну!');
    });
}

// Track which skills and saving throws are manually overridden
const manualOverrides = {
    skills: new Set(),
    savingThrows: new Set()
};

// Function to toggle skill override
function toggleSkillOverride(skillName) {
    const valueInput = document.getElementById(skillName + 'Value');
    const overrideBtn = valueInput.nextElementSibling;

    if (manualOverrides.skills.has(skillName)) {
        // Disable override - recalculate automatically
        manualOverrides.skills.delete(skillName);
        valueInput.readOnly = true;
        overrideBtn.classList.remove('active');
        overrideBtn.title = 'Увімкнути ручний ввід';

        // Recalculate the value
        valueInput.value = calculateSkillValue(skillName);
    } else {
        // Enable override - allow manual editing
        manualOverrides.skills.add(skillName);
        valueInput.readOnly = false;
        overrideBtn.classList.add('active');
        overrideBtn.title = 'Вимкнути ручний ввід (повернутися до автоматичного розрахунку)';
        valueInput.focus();
    }
}

// Function to toggle saving throw override
function toggleSavingThrowOverride(saveShort) {
    const valueInput = document.getElementById(saveShort + 'SaveValue');
    const overrideBtn = valueInput.nextElementSibling;

    if (manualOverrides.savingThrows.has(saveShort)) {
        // Disable override - recalculate automatically
        manualOverrides.savingThrows.delete(saveShort);
        valueInput.readOnly = true;
        overrideBtn.classList.remove('active');
        overrideBtn.title = 'Увімкнути ручний ввід';

        // Recalculate the value
        const abilityMap = {
            'str': 'strength',
            'dex': 'dexterity',
            'con': 'constitution',
            'int': 'intelligence',
            'wis': 'wisdom',
            'cha': 'charisma'
        };
        valueInput.value = calculateSavingThrowValue(abilityMap[saveShort]);
    } else {
        // Enable override - allow manual editing
        manualOverrides.savingThrows.add(saveShort);
        valueInput.readOnly = false;
        overrideBtn.classList.add('active');
        overrideBtn.title = 'Вимкнути ручний ввід (повернутися до автоматичного розрахунку)';
        valueInput.focus();
    }
}
