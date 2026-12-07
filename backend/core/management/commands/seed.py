from datetime import timedelta
from django.core.management.base import BaseCommand
from django.utils import timezone
from core.models import *
P = lambda kw, n, w=480, h=320: f"https://loremflickr.com/{w}/{h}/{kw}?lock={n}"
# category: (emoji, photo keyword, [(name, price, veg, mins, spice, keyword, description)])
MENU = {
 "Dum Biryani": ("🍚", "biryani", [
  ("Nizami Chicken Dum Biryani", 360, 0, 20, "Medium", "biryani", "Slow-cooked basmati layered with marinated chicken, saffron and fried onions."),
  ("Hyderabadi Mutton Dum Biryani", 460, 0, 25, "Spicy", "mutton", "Tender goat pieces dum-cooked with aged basmati and stone-ground spices."),
  ("Dum Egg Biryani", 270, 0, 15, "Medium", "egg", "Spiced shallow-fried eggs nestled in fragrant saffron rice."),
  ("Shahi Paneer Dum Biryani", 300, 1, 18, "Medium", "paneer", "Soft paneer cubes in a rich cashew masala layered with basmati."),
  ("Veg Dum Biryani", 260, 1, 18, "Medium", "pulao", "Garden vegetables and whole spices sealed and steamed to perfection.")]),
 "Starters & Tandoor": ("🍢", "tandoori", [
  ("Chicken Tikka", 280, 0, 20, "Spicy", "tikka", "Yogurt-marinated chicken pieces chargrilled in the tandoor."),
  ("Paneer Tikka", 240, 1, 18, "Medium", "paneer", "Smoky tandoori paneer grilled with peppers and onions."),
  ("Veg Samosa", 60, 1, 8, "Mild", "samosa", "Crisp pastry stuffed with spiced potato and green peas."),
  ("Tandoori Chicken", 320, 0, 25, "Spicy", "tandoori", "Chicken roasted in a clay oven with a red chilli marinade."),
  ("Hara Bhara Kabab", 200, 1, 15, "Mild", "kebab", "Spinach, peas and potato patties shallow fried until golden.")]),
 "Indian Curries": ("🍛", "curry", [
  ("Butter Chicken", 340, 0, 22, "Medium", "butterchicken", "Tandoori chicken simmered in a creamy tomato and butter gravy."),
  ("Dal Tadka", 180, 1, 15, "Medium", "dal", "Yellow lentils tempered with garlic, cumin and ghee."),
  ("Palak Paneer", 250, 1, 18, "Mild", "spinach", "Paneer cubes in a smooth, lightly spiced spinach gravy."),
  ("Chicken Curry", 300, 0, 22, "Spicy", "curry", "Home-style chicken curry with freshly roasted masala."),
  ("Chole Bhature", 170, 1, 15, "Medium", "chole", "Spiced chickpeas served with fluffy fried bhature.")]),
 "Breads & Rice": ("🫓", "naan", [
  ("Butter Naan", 50, 1, 8, "Mild", "naan", "Soft tandoor-baked bread brushed with butter."),
  ("Garlic Naan", 70, 1, 8, "Mild", "garlic", "Naan topped with roasted garlic and fresh coriander."),
  ("Lachha Paratha", 60, 1, 8, "Mild", "paratha", "Flaky, layered whole-wheat paratha cooked on the tawa."),
  ("Jeera Rice", 140, 1, 10, "Mild", "rice", "Fluffy basmati rice tossed with cumin and ghee."),
  ("Veg Pulao", 180, 1, 15, "Mild", "pulao", "Fragrant rice cooked with seasonal vegetables and mild spices.")]),
 "South Indian": ("🥞", "dosa", [
  ("Masala Dosa", 120, 1, 12, "Medium", "dosa", "Crisp rice crepe filled with spiced potato, served with chutneys and sambar."),
  ("Idli Sambar", 80, 1, 8, "Mild", "idli", "Steamed rice cakes with piping hot sambar and coconut chutney."),
  ("Medu Vada", 90, 1, 10, "Mild", "vada", "Golden lentil doughnuts, crisp outside and fluffy inside."),
  ("Rava Dosa", 130, 1, 12, "Mild", "crepe", "Lacy semolina dosa with onions, cumin and green chillies."),
  ("Onion Uttapam", 110, 1, 12, "Mild", "pancake", "Thick South Indian pancake topped with onions and tomatoes.")]),
 "Chinese": ("🍜", "noodles", [
  ("Veg Hakka Noodles", 160, 1, 12, "Medium", "noodles", "Wok-tossed noodles with crunchy vegetables and soy."),
  ("Chicken Fried Rice", 200, 0, 14, "Medium", "friedrice", "Smoky fried rice with egg, chicken and spring onions."),
  ("Chilli Chicken", 240, 0, 15, "Spicy", "chilli", "Crispy chicken tossed in a hot garlic and chilli sauce."),
  ("Veg Manchurian", 190, 1, 14, "Medium", "manchurian", "Fried vegetable dumplings in a tangy Manchurian gravy."),
  ("Veg Spring Rolls", 150, 1, 10, "Mild", "springroll", "Crisp rolls filled with cabbage, carrot and noodles.")]),
 "Burgers & Fries": ("🍔", "burger", [
  ("Classic Veg Burger", 120, 1, 10, "Mild", "burger", "Crunchy veg patty with lettuce, tomato and house sauce."),
  ("Chicken Burger", 160, 0, 12, "Medium", "chickenburger", "Juicy fried chicken fillet in a toasted sesame bun."),
  ("Cheese Burger", 170, 0, 12, "Mild", "cheeseburger", "Grilled patty with melted cheddar, pickles and onions."),
  ("Paneer Burger", 150, 1, 10, "Medium", "sandwich", "Spiced paneer patty with mint mayo and crisp lettuce."),
  ("French Fries", 90, 1, 8, "Mild", "fries", "Golden, salted fries served hot with ketchup.")]),
 "Pizza & Pasta": ("🍕", "pizza", [
  ("Margherita Pizza", 220, 1, 15, "Mild", "margherita", "Classic tomato, mozzarella and fresh basil on a thin crust."),
  ("Farmhouse Pizza", 280, 1, 18, "Mild", "pizza", "Loaded with capsicum, onion, mushroom and sweet corn."),
  ("Pepperoni Pizza", 320, 0, 18, "Medium", "pepperoni", "Spicy pepperoni slices over bubbling mozzarella."),
  ("White Sauce Pasta", 210, 1, 15, "Mild", "pasta", "Penne in a creamy garlic béchamel with herbs."),
  ("Garlic Bread", 140, 1, 10, "Mild", "garlicbread", "Toasted baguette with garlic butter and melted cheese.")]),
 "Momos & Rolls": ("🥟", "dumplings", [
  ("Veg Steamed Momos", 100, 1, 12, "Mild", "momos", "Soft steamed dumplings with cabbage and carrot filling."),
  ("Chicken Steamed Momos", 130, 0, 12, "Mild", "dumpling", "Juicy chicken dumplings served with spicy red chutney."),
  ("Fried Chicken Momos", 150, 0, 14, "Medium", "friedmomos", "Crisp-fried chicken momos with schezwan dip."),
  ("Paneer Kathi Roll", 140, 1, 10, "Medium", "wrap", "Spiced paneer and onions rolled in a flaky paratha."),
  ("Chicken Kathi Roll", 160, 0, 10, "Medium", "kathiroll", "Egg-layered paratha stuffed with tender chicken tikka.")]),
 "Sandwiches": ("🥪", "sandwich", [
  ("Veg Grilled Sandwich", 100, 1, 8, "Mild", "toast", "Toasted bread with vegetables, mint chutney and cheese."),
  ("Club Sandwich", 160, 0, 10, "Mild", "clubsandwich", "Triple-decker with chicken, egg, lettuce and mayo."),
  ("Chicken Sandwich", 150, 0, 10, "Mild", "sandwich", "Shredded chicken, cucumber and creamy dressing."),
  ("Paneer Sandwich", 130, 1, 8, "Mild", "panini", "Grilled sandwich with masala paneer and onions."),
  ("Bombay Masala Sandwich", 90, 1, 8, "Medium", "bread", "Street-style sandwich with potato, beetroot and green chutney.")]),
 "Royal Desserts": ("🍨", "dessert", [
  ("Gulab Jamun", 90, 1, 5, "Mild", "gulabjamun", "Soft milk dumplings soaked in cardamom sugar syrup."),
  ("Rasmalai", 110, 1, 5, "Mild", "rasmalai", "Spongy cheese discs floating in saffron milk."),
  ("Kulfi Falooda", 130, 1, 5, "Mild", "kulfi", "Traditional kulfi with falooda noodles and rose syrup."),
  ("Chocolate Brownie", 150, 1, 6, "Mild", "brownie", "Warm fudgy brownie served with vanilla ice cream."),
  ("Gajar Halwa", 120, 1, 6, "Mild", "halwa", "Slow-cooked carrot pudding with ghee, nuts and khoya.")]),
 "Beverages & Juices": ("🥤", "juice", [
  ("Sweet Lassi", 80, 1, 3, "Mild", "lassi", "Thick chilled yogurt drink with a touch of cardamom."),
  ("Masala Chai", 40, 1, 4, "Mild", "chai", "Hot tea brewed with ginger, cardamom and milk."),
  ("Cold Coffee", 110, 1, 4, "Mild", "coffee", "Creamy iced coffee blended with ice cream."),
  ("Fresh Orange Juice", 90, 1, 4, "Mild", "orangejuice", "Freshly squeezed oranges, served chilled."),
  ("Mint Mojito", 100, 1, 4, "Mild", "mojito", "Refreshing lime, mint and soda cooler.")]),
}
OFFERS = {"Nizami Chicken Dum Biryani": 15, "Paneer Tikka": 20, "Butter Chicken": 10, "Kulfi Falooda": 25, "Margherita Pizza": 15,
          "Masala Dosa": 10, "Chicken Burger": 20, "Cold Coffee": 10, "Chilli Chicken": 12}
class Command(BaseCommand):
    help = "Load sample menu, photos, offers and demo users"
    def handle(self, *a, **k):
        n = 0
        for cat, (emoji, ckw, dishes) in MENU.items():
            c, _ = Category.objects.get_or_create(name=cat, defaults={"emoji": emoji})
            c.image_url = P(ckw, len(cat), 200, 200); c.save()
            for name, price, veg, mins, spice, kw, desc in dishes:
                n += 1
                Dish.objects.update_or_create(name=name, defaults=dict(category=c, price=price, is_veg=bool(veg), prep_time=mins,
                    spice=spice, description=desc, image_url=P(kw, n), stock=50))
        for i, (name, off) in enumerate(OFFERS.items()):
            Dish.objects.filter(name=name).update(discount=off, offer_ends=timezone.now() + timedelta(days=3 + i, hours=5 * i))
        for u, r, su in [("admin", "admin", True), ("kitchen", "kitchen", False), ("customer", "customer", False)]:
            if not User.objects.filter(username=u).exists():
                x = User.objects.create_user(u, f"{u}@foodorderpro.com", "pass1234", role=r)
                if su: x.is_staff = x.is_superuser = True; x.save()
        self.stdout.write(f"Done: {Dish.objects.count()} dishes in {Category.objects.count()} categories. Logins: admin / kitchen / customer, password pass1234")
