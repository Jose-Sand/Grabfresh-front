import { useState } from 'react'
import { FileType } from './index'
import { toast } from 'react-toastify'

export default function useFileUploader(showPreview: boolean = true, quantity: number = 1, acceptedMimeTypes: string[] = ['image/jpeg', 'image/png']) {
	const [selectedFiles, setSelectedFiles] = useState<FileType[]>([])

	/**
	 * Handled the accepted files and shows the preview
	 */
	const handleAcceptedFiles = (
		files: FileType[],
		callback?: (files: FileType[]) => void
	) => {
		var allFiles = files
		if (files.length > quantity || selectedFiles.length >= quantity)
			return toast.error(`Solo puedes subir ${quantity} archivos`);
		if (showPreview) {
			files.map((file) =>
				Object.assign(file, {
					preview:
						file['type'].split('/')[0] === 'image'
							? URL.createObjectURL(file)
							: null,
					formattedSize: formatBytes(file.size),
				})
			)

			allFiles = [...selectedFiles]
			allFiles.push(...files)
			allFiles = allFiles.filter((file) => {
				const isValid = acceptedMimeTypes.includes(file.type);
				if (!isValid) {
					toast.error(`El archivo ${file.name} no es un tipo de archivo válido, por favor sube un archivo de tipo ${acceptedMimeTypes.join(', ')}`);
				}
				return isValid;
			})
			setSelectedFiles(allFiles)
		}

		if (callback) callback(allFiles)
	}

	/**
	 * Formats the size
	 */
	const formatBytes = (bytes: number, decimals: number = 2) => {
		if (bytes === 0) return '0 Bytes'
		const k = 1024
		const dm = decimals < 0 ? 0 : decimals
		const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']

		const i = Math.floor(Math.log(bytes) / Math.log(k))
		return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
	}

	/*
	 * Removes the selected file
	 */
	const removeFile = (file: FileType) => {
		const newFiles = [...selectedFiles]
		newFiles.splice(newFiles.indexOf(file), 1)
		setSelectedFiles(newFiles)
	}

	return {
		selectedFiles,
		handleAcceptedFiles,
		removeFile,
	}
}
