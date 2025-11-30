export interface MenuItemTypes {
	key: string
	label: string
	isTitle?: boolean
	icon?: string
	url?: string
	badge?: {
		variant: string
		text: string
	}
	parentKey?: string
	target?: string
	children?: MenuItemTypes[]
}

const MENU_ITEMS: MenuItemTypes[] = [
	{
		key: 'Admin',
		label: 'Admin',
		isTitle: true,
	},
	// {
	// 	key: 'dashboard',
	// 	label: 'Dashboards',
	// 	isTitle: false,
	// 	url: '/',
	// 	icon: 'ri-dashboard-3-line',
	// },
	{
		key: 'restaurants',
		label: 'Restaurantes',
		isTitle: false,
		url: '/admin/restaurants',
		icon: 'ri-restaurant-2-line',
	},
	{
		key: 'products',
		label: 'Productos',
		isTitle: false,
		icon: 'ri-shopping-cart-2-line',
		url: '/admin/products',
	},
]

export { MENU_ITEMS }
