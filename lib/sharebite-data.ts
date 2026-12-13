export type FoodListing = {
  id: string
  title: string
  description: string
  category: string
  quantity: number
  unit: string
  location: string
  donor: string
  deadline: string
  image: string
  distance: number
  status: 'Available' | 'Claimed'
  preparation: string
  storage: string
  allergens: string
}

export const initialFoods: FoodListing[] = [
  { id: 'rice-01', title: 'Fresh Vegetable Rice', description: 'A wholesome batch of freshly prepared vegetable rice, packed individually and ready for pickup.', category: 'Meals', quantity: 25, unit: 'meals', location: 'Kolkata', donor: 'Green Spoon Kitchen', deadline: 'Today, 7:30 PM', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85', distance: 1.2, status: 'Available', preparation: 'Today, 1:15 PM', storage: 'Keep covered in a cool place. Reheat thoroughly before serving.', allergens: 'May contain traces of peanuts.' },
  { id: 'biryani-02', title: 'Garden Veg Biryani', description: 'Fragrant basmati rice with seasonal vegetables and whole spices.', category: 'Meals', quantity: 40, unit: 'meals', location: 'Salt Lake', donor: 'The Curry Leaf', deadline: 'Today, 8:00 PM', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', distance: 2.8, status: 'Available', preparation: 'Today, 2:00 PM', storage: 'Refrigerate if pickup is delayed. Serve hot.', allergens: 'Contains dairy.' },
  { id: 'bread-03', title: 'Fresh Bread Packets', description: 'Soft assorted loaves and dinner rolls from this morning’s bake.', category: 'Bakery', quantity: 30, unit: 'packets', location: 'Howrah', donor: 'Daily Crumb Bakery', deadline: 'Today, 6:45 PM', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85', distance: 3.4, status: 'Available', preparation: 'Today, 8:00 AM', storage: 'Store in a dry, clean place.', allergens: 'Contains wheat and gluten.' },
  { id: 'curry-04', title: 'Mixed Vegetable Curry', description: 'Seasonal vegetables in a mild, comforting tomato gravy.', category: 'Meals', quantity: 20, unit: 'meals', location: 'New Town', donor: 'Saffron Table', deadline: 'Today, 7:00 PM', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', distance: 4.1, status: 'Available', preparation: 'Today, 12:30 PM', storage: 'Keep chilled until collection.', allergens: 'Prepared in a kitchen that handles nuts.' },
  { id: 'lunch-05', title: 'Packed Lunch Boxes', description: 'Balanced lunch boxes with rice, dal, vegetables and a seasonal side.', category: 'Meals', quantity: 50, unit: 'meals', location: 'Park Street', donor: 'Neighbourhood Table', deadline: 'Today, 6:30 PM', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', distance: 1.8, status: 'Available', preparation: 'Today, 11:45 AM', storage: 'Keep sealed; best consumed today.', allergens: 'Contains dairy.' },
  { id: 'fruit-06', title: 'Fresh Seasonal Fruits', description: 'A mix of apples, bananas and oranges, sorted and ready to share.', category: 'Produce', quantity: 15, unit: 'kg', location: 'Behala', donor: 'Harvest Market', deadline: 'Tomorrow, 10:00 AM', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=85', distance: 5.2, status: 'Available', preparation: 'Today, 10:00 AM', storage: 'Keep in a clean, cool place.', allergens: 'No known allergens.' },
  { id: 'dal-07', title: 'Chapati & Dal', description: 'Soft whole-wheat chapatis paired with a mild yellow lentil dal.', category: 'Meals', quantity: 35, unit: 'meals', location: 'Dum Dum', donor: 'Annapurna Canteen', deadline: 'Today, 8:15 PM', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', distance: 6.4, status: 'Available', preparation: 'Today, 3:00 PM', storage: 'Keep covered and reheat before serving.', allergens: 'Contains wheat and gluten.' },
  { id: 'sandwich-08', title: 'Garden Sandwich Packs', description: 'Freshly made vegetable sandwiches, individually wrapped.', category: 'Bakery', quantity: 20, unit: 'packs', location: 'Ballygunge', donor: 'Little Green Café', deadline: 'Today, 7:15 PM', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85', distance: 2.2, status: 'Available', preparation: 'Today, 1:00 PM', storage: 'Keep chilled and consume today.', allergens: 'Contains wheat; may contain dairy.' },
  { id: 'pulao-09', title: 'Vegetable Pulao', description: 'Lightly spiced basmati pulao with garden vegetables.', category: 'Meals', quantity: 30, unit: 'meals', location: 'Garia', donor: 'Bengal Harvest', deadline: 'Tomorrow, 9:30 AM', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85', distance: 7.3, status: 'Available', preparation: 'Today, 2:30 PM', storage: 'Refrigerate and reheat thoroughly.', allergens: 'Prepared in a kitchen that handles dairy.' },
  { id: 'food-10', title: 'Fresh Food Packets', description: 'A mix of home-style rice, vegetables and lentils in sealed portions.', category: 'Meals', quantity: 25, unit: 'packets', location: 'Rajarhat', donor: 'Kind Plate Collective', deadline: 'Today, 8:30 PM', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', distance: 5.9, status: 'Available', preparation: 'Today, 2:15 PM', storage: 'Keep sealed; refrigerate if not served soon.', allergens: 'May contain traces of nuts.' },
]

export const partners = [
  { name: 'Green Spoon Kitchen', type: 'Restaurant', place: 'Kolkata', impact: '1,240 meals shared' },
  { name: 'Daily Crumb Bakery', type: 'Bakery', place: 'Howrah', impact: '680 packets rescued' },
  { name: 'The Curry Leaf', type: 'Restaurant', place: 'Salt Lake', impact: '940 meals shared' },
  { name: 'Saffron Table', type: 'Hotel & Catering', place: 'New Town', impact: '730 meals shared' },
  { name: 'Neighbourhood Table', type: 'Restaurant', place: 'Park Street', impact: '510 meals shared' },
  { name: 'Hope Kitchen Kolkata', type: 'NGO', place: 'Kolkata', impact: '2,400 people supported' },
  { name: 'Naba Disha Foundation', type: 'NGO', place: 'Howrah', impact: '1,180 people supported' },
  { name: 'Uday Community Trust', type: 'NGO', place: 'Salt Lake', impact: '860 people supported' },
  { name: 'Anandam Outreach', type: 'NGO', place: 'Behala', impact: '620 people supported' },
  { name: 'Eastline Industries', type: 'CSR Partner', place: 'Kolkata', impact: '5,000 meals funded' },
  { name: 'PeopleFirst Group', type: 'CSR Partner', place: 'New Town', impact: '3,200 meals funded' },
  { name: 'Goodways Logistics', type: 'Logistics', place: 'Greater Kolkata', impact: '420 pickups completed' },
]

export const monthlyImpact = [
  { month: 'Jul', donations: 34, meals: 680 }, { month: 'Aug', donations: 42, meals: 840 },
  { month: 'Sep', donations: 38, meals: 760 }, { month: 'Oct', donations: 56, meals: 1120 },
  { month: 'Nov', donations: 49, meals: 980 }, { month: 'Dec', donations: 68, meals: 1360 },
]

export const plans = [
  { name: 'Basic', price: '₹0', subtitle: 'A good place to begin', features: ['Food donation listings', 'Basic impact dashboard', 'Donation history', 'Standard support'] },
  { name: 'Growth', price: '₹499', subtitle: 'For growing food businesses', features: ['Everything in Basic', 'Advanced donation analytics', 'Monthly impact reports', 'Priority listing tools'] },
  { name: 'Business', price: '₹999', subtitle: 'For multi-outlet teams', features: ['Everything in Growth', 'Multi-outlet management', 'Organisation analytics', 'Priority support'] },
]
