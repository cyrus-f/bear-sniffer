
class Severity {

    /* Severity Labels */
    static critical = "critical";
    static major = "major";
    static minor = "minor";

    /* Predefined Colours from VSCode Styling */
    static _colours = {
        [this.critical]: "var(--vscode-editorError-foreground)",
        [this.major]: "var(--vscode-editorWarning-foreground)",
        [this.minor]: "var(--vscode-editorInfo-foreground)"
    };

    /**
     * 
     * @param {string} severity 
     * @returns colour variable for the associated severity
     */
    static getColour(severity) {
        return this._colours[this.toSeverity(severity)];
    }


    /**
     * 
     * @param {string} severity 
     * @returns a normalized string of the severity or undefined if no severity could be determined
     */
    static toSeverity(severity) {
        return severity?.trim().toLowerCase();
    }

}

export default Severity;
