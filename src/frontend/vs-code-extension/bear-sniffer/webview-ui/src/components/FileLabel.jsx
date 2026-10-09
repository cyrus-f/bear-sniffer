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
        <p className="text-xs font-semibold">
            <span>Sniffing: </span>
            <span>{ !filePath || filePath === '' ? "None" : filePath }</span>
        </p>
    );
}

export default FileLabel;