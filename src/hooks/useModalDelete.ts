import { useState } from 'react'

export default function useModalDelete() {
	const [isOpen, setIsOpen] = useState(false);

	const [size, setSize] = useState<'sm' | 'lg' | 'xl'>();
	const [className, setClassName] = useState<string>('');
	const [scroll, setScroll] = useState<boolean>(false);
	const [id, setId] = useState<number | null>(null);
	// Opens large modal
	const openModalWithSize = (size: 'sm' | 'lg' | 'xl', id?: number) => {
		setSize(size)
		setClassName('')
		setScroll(false)
		setIsOpen(!isOpen)
		if(id)
			setId(id)
	}

	return {
		isOpenDelete: isOpen,
		sizeDelete: size,
		classNameDelete: className,
		scrollDelete: scroll,
		setIsOpenDelete: setIsOpen,
		openModalWithSizeDelete: openModalWithSize,
		id,
	}
}
