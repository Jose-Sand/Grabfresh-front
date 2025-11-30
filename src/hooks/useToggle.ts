import { useCallback, useState } from 'react'

export default function useToggle(
): [boolean, () => void, () => void, () => void] {
	const [isOpen, setIsOpen] = useState(false)
	const show = useCallback(() => setIsOpen(true), [])
	const hide = useCallback(() => {
		setIsOpen(false);
	}, [])
	const toggle = useCallback(() => {
		setIsOpen(!isOpen);
	}, [isOpen])

	return [isOpen, toggle, show, hide]
}
