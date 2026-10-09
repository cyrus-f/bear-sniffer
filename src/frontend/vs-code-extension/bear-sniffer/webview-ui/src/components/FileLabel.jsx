import { useEffect, useState } from "react";

/**
 * 
 * @param {*} param0 
 */
function FileLabel({ file }) {

    const [filePath, setFilePath] = useState(file);

    useEffect(() => {
        setFilePath(file);
    }, [file]);

    return (
        <p className="text-xs">
            {!filePath || filePath === '' ? "No active file" : "Sniffing: " + filePath}
        </p>
    );
}

export default FileLabel;