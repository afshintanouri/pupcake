import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Printer, ShieldAlert, Utensils } from 'lucide-react';
import { bakeryImages } from '../assets/images';

interface BlogPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const BLOG_SEO = {
  title: 'Best Puppy Cake: Easy Dog Cake Recipe & Decoration Ideas',
  description:
    'Make your dog’s birthday extra special with an easy dog cake recipe, safe frosting ideas and dog-friendly cake decoration tips.',
  slug: '/best-puppy-cake-dog-cake-recipe',
  keywords:
    'dog cake recipe, safe frosting, cake decoration, puppy birthday cake, dog birthday cake, dog-friendly cake, puppy cake recipe, dog cake ingredients, dog birthday cake ideas, dog-safe cake',
};

const HOME_SEO = {
  title: 'Pupcake Adelaide | Bespoke Dog Birthday Cakes & Delivery',
  description:
    'Bespoke dog birthday cakes handcrafted with human-grade organic ingredients and edible pup photo prints. Delivered fresh across Adelaide metro.',
};

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigateHome }) => {
  const [batchMultiplier, setBatchMultiplier] = useState<1 | 2>(1);
  const [copiedIngredients, setCopiedIngredients] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const prevTitle = document.title;
    document.title = BLOG_SEO.title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', BLOG_SEO.description);
    updateMeta('meta[property="og:title"]', BLOG_SEO.title);
    updateMeta('meta[property="og:description"]', BLOG_SEO.description);

    // Inject meta keywords if not present
    let keywordsMeta = document.querySelector('meta[name="keywords"]');
    let createdKeywordsMeta = false;
    if (!keywordsMeta) {
      keywordsMeta = document.createElement('meta');
      keywordsMeta.setAttribute('name', 'keywords');
      document.head.appendChild(keywordsMeta);
      createdKeywordsMeta = true;
    }
    keywordsMeta.setAttribute('content', BLOG_SEO.keywords);

    // Inject Recipe + BlogPosting Schema.org JSON-LD
    const ldJsonScript = document.createElement('script');
    ldJsonScript.type = 'application/ld+json';
    ldJsonScript.id = 'pupcake-blog-schema';
    ldJsonScript.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: 'The Best Puppy Cake: A Dog-Friendly Birthday Cake They’ll Love',
          description: BLOG_SEO.description,
          keywords: BLOG_SEO.keywords,
          author: {
            '@type': 'Organization',
            name: 'Pupcake Adelaide',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Pupcake Adelaide',
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${window.location.origin}${window.location.pathname}#${BLOG_SEO.slug}`,
          },
        },
        {
          '@type': 'Recipe',
          name: 'An Easy Dog Cake Recipe for Birthdays',
          description:
            'A simple, dog-friendly birthday cake made with oat flour, plain pumpkin purée, egg, xylitol-free peanut butter, and grated carrot.',
          recipeCategory: 'Dog Treats',
          keywords: 'dog cake recipe, puppy cake recipe, safe frosting, cake decoration',
          recipeYield: '1 small birthday cake or mini pupcakes',
          recipeIngredient: [
            '1 cup oat flour',
            '1/2 cup plain pumpkin purée',
            '1 egg',
            '2 tablespoons xylitol-free, unsweetened peanut butter',
            '1/2 grated carrot',
          ],
          recipeInstructions: [
            {
              '@type': 'HowToStep',
              text: 'Mix the oat flour, plain pumpkin purée, egg, xylitol-free peanut butter, and grated carrot into a thick batter.',
            },
            {
              '@type': 'HowToStep',
              text: 'Transfer to a small greased cake tin and bake at 180°C until the centre is cooked through.',
            },
            {
              '@type': 'HowToStep',
              text: 'Let the cake cool completely before adding a thin layer of safe frosting and dog-friendly decorations.',
            },
          ],
        },
      ],
    });
    document.head.appendChild(ldJsonScript);

    return () => {
      document.title = prevTitle || HOME_SEO.title;
      updateMeta('meta[name="description"]', HOME_SEO.description);
      updateMeta('meta[property="og:title"]', HOME_SEO.title);
      updateMeta('meta[property="og:description"]', HOME_SEO.description);
      if (createdKeywordsMeta && keywordsMeta.parentNode) {
        keywordsMeta.parentNode.removeChild(keywordsMeta);
      }
      const existingSchema = document.getElementById('pupcake-blog-schema');
      if (existingSchema && existingSchema.parentNode) {
        existingSchema.parentNode.removeChild(existingSchema);
      }
    };
  }, []);

  const recipeIngredients =
    batchMultiplier === 1
      ? [
          '1 cup oat flour',
          '½ cup plain pumpkin purée',
          '1 egg',
          '2 tablespoons xylitol-free, unsweetened peanut butter',
          '½ grated carrot',
        ]
      : [
          '2 cups oat flour',
          '1 cup plain pumpkin purée',
          '2 eggs',
          '4 tablespoons xylitol-free, unsweetened peanut butter',
          '1 whole grated carrot',
        ];

  const handleCopyIngredients = async () => {
    try {
      await navigator.clipboard.writeText(recipeIngredients.join('\n'));
      setCopiedIngredients(true);
      setTimeout(() => setCopiedIngredients(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <article className="bg-[#FAF7F2] py-10 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#EADBCC] pb-4">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#A2672E] hover:text-[#2C2723] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Pupcake Adelaide</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-stone-500">
            <span>Bakery Journal</span>
            <span aria-hidden="true">·</span>
            <span>Dog-Safe Baking</span>
            <span aria-hidden="true">·</span>
            <span>6 min read</span>
          </div>
        </div>

        {/* Article Header */}
        <header className="max-w-3xl mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#2D5A43] mb-3">
            <span>Dog Cake Recipe</span>
            <span aria-hidden="true">·</span>
            <span>Safe Frosting</span>
            <span aria-hidden="true">·</span>
            <span>Cake Decoration</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2C2723] tracking-tight leading-[1.12] font-display text-balance">
            The Best Puppy Cake: A Dog-Friendly Birthday Cake They’ll Love
          </h1>

          <p className="mt-5 text-lg text-[#5A5148] leading-relaxed">
            Your dog’s birthday deserves more than an extra biscuit. Whether you are celebrating a first birthday, an adoption anniversary or another year with your favourite four-legged family member, a homemade puppy cake can make the occasion feel properly special.
          </p>
        </header>

        {/* Hero Feature Photography */}
        <div className="mb-12 rounded-3xl overflow-hidden border border-[#EADBCC] bg-white shadow-sm">
          <div className="aspect-16/9 max-h-[460px] w-full overflow-hidden">
            <img
              src={bakeryImages.bakingStory}
              alt="Handcrafted dog-friendly birthday cake prepared with pumpkin, oats, and fresh berries"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="px-6 py-3 bg-white border-t border-[#F0EBE1] flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <span>Simple, wholesome ingredients crafted with dogs in mind</span>
            <span>Pupcake Adelaide Journal</span>
          </div>
        </div>

        {/* Two-Column Editorial Body + Sticky Recipe/Order Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Prose Column (65–72ch readable measure) */}
          <div className="lg:col-span-8 space-y-10 text-[#3F3934] text-base leading-[1.75]">
            <p>
              The trick is making something that looks like a celebration cake but is actually designed with dogs in mind. From choosing ingredients to making safe frosting and getting creative with cake decoration, here is how to create a puppy cake worthy of the birthday photos.
            </p>

            {/* Section 1 */}
            <section id="good-puppy-cake" className="space-y-4 pt-2 border-t border-[#EADBCC]/80">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C2723] font-display tracking-tight pt-4">
                What Makes a Good Puppy Cake?
              </h2>
              <p>
                A great puppy cake should be simple, appealing and made with dog-appropriate ingredients. Unlike our birthday cakes, it does not need loads of sugar, butter or rich icing to taste good to a dog.
              </p>
              <p>
                For a basic dog cake recipe, you can build the cake around familiar ingredients such as:
              </p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#A2672E]">
                <li>plain pumpkin purée</li>
                <li>carrot</li>
                <li>egg</li>
                <li>oats or oat flour</li>
                <li>unsweetened peanut butter that contains no xylitol</li>
                <li>small amounts of dog-appropriate fruit, such as blueberries</li>
              </ul>
              <p className="bg-[#F2EDE4] border border-[#E2D6C3] rounded-2xl p-4 text-sm text-[#2C2723]">
                Keep portions modest. A puppy cake should be a special treat rather than a replacement for your dog&apos;s normal nutritionally balanced meal.
              </p>
            </section>

            {/* Section 2: Ingredients to keep out */}
            <section id="ingredients-to-avoid" className="space-y-4 pt-2 border-t border-[#EADBCC]/80">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C2723] font-display tracking-tight pt-4">
                Ingredients to Keep Out of the Cake
              </h2>
              <p>
                This is the part where being a slightly obsessed pet parent pays off. Always check every ingredient before it reaches the mixing bowl.
              </p>

              <div className="bg-white border border-rose-200 rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-rose-800">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Avoid ingredients that can be harmful to dogs, including:</span>
                </div>
                <ul className="space-y-2 pl-5 list-disc marker:text-rose-600 text-sm text-stone-700">
                  <li>chocolate and cocoa</li>
                  <li>xylitol, which may appear in some sugar-free products</li>
                  <li>grapes and raisins</li>
                  <li>macadamia nuts</li>
                  <li>alcohol</li>
                  <li>coffee or other sources of caffeine</li>
                </ul>
              </div>

              <p>
                Also remember that “dog-friendly” does not automatically mean suitable for every dog. Allergies, digestive problems and health conditions can change what an individual dog should eat.
              </p>
            </section>

            {/* Section 3: Recipe Card */}
            <section id="easy-recipe" className="space-y-5 pt-2 border-t border-[#EADBCC]/80">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C2723] font-display tracking-tight pt-4">
                An Easy Dog Cake Recipe for Birthdays
              </h2>
              <p>For a simple small birthday cake, try this combination:</p>

              {/* Interactive Recipe Card */}
              <div className="bg-white rounded-3xl border border-[#EADBCC] p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#F0EBE1]">
                  <div className="flex items-center gap-2.5">
                    <Utensils className="w-5 h-5 text-[#A2672E]" />
                    <h3 className="text-lg font-bold text-[#2C2723]">Ingredients</h3>
                  </div>

                  {/* Interactive Batch Size Toggle & Copy */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 p-1 bg-[#F5EFE6] rounded-xl">
                      <button
                        type="button"
                        onClick={() => setBatchMultiplier(1)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          batchMultiplier === 1
                            ? 'bg-white text-[#2C2723] shadow-2xs'
                            : 'text-stone-600 hover:text-[#2C2723]'
                        }`}
                      >
                        1x Small Cake
                      </button>
                      <button
                        type="button"
                        onClick={() => setBatchMultiplier(2)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          batchMultiplier === 2
                            ? 'bg-white text-[#2C2723] shadow-2xs'
                            : 'text-stone-600 hover:text-[#2C2723]'
                        }`}
                      >
                        2x Party Batch
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyIngredients}
                      className="px-3 py-2 text-xs font-semibold text-stone-700 bg-[#FAF7F2] hover:bg-[#EDE5D8] border border-[#E2D6C3] rounded-xl transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      {copiedIngredients ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <ul className="space-y-2.5 pl-5 list-disc marker:text-[#2D5A43] text-stone-800 font-medium">
                  {recipeIngredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#F0EBE1] space-y-3 text-sm sm:text-base text-stone-700">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#A2672E]">
                    Method
                  </h4>
                  <p>
                    Mix the ingredients into a thick batter, transfer to a small greased cake tin and bake at 180°C until the centre is cooked through. Let the cake cool completely before adding frosting.
                  </p>
                  <p className="text-sm text-stone-600">
                    For smaller dogs, you can turn the same mixture into mini pupcakes. They are easier to portion and particularly handy if several canine guests are coming to the birthday party.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Safe Frosting */}
            <section id="safe-frosting" className="space-y-4 pt-2 border-t border-[#EADBCC]/80">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C2723] font-display tracking-tight pt-4">
                Safe Frosting: Skip the Sugar
              </h2>
              <p>What is a birthday cake without frosting?</p>
              <p>
                Thankfully, safe frosting for dogs does not need to involve buttercream or piles of icing sugar.
              </p>
              <p>
                A simple option is a thin layer of plain pumpkin purée. Depending on your dog&apos;s individual dietary needs, other possibilities might include a small quantity of xylitol-free peanut butter or an appropriate plain yoghurt.
              </p>
              <p>
                The important word here is <strong>plain</strong>. Check the ingredient label rather than assuming a product is dog-safe.
              </p>
              <p>
                And remember, the frosting is decoration, not dinner. A thin layer usually gives you all the visual impact you need.
              </p>
            </section>

            {/* Section 5: Decoration Ideas */}
            <section id="cake-decoration" className="space-y-4 pt-2 border-t border-[#EADBCC]/80">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C2723] font-display tracking-tight pt-4">
                Puppy Cake Decoration Ideas
              </h2>
              <p>This is where you can have some fun.</p>
              <p>
                Dog-friendly cake decoration can turn a fairly ordinary-looking bake into something ready for the birthday photos.
              </p>

              <div className="my-6 rounded-2xl overflow-hidden border border-[#EADBCC] bg-white">
                <img
                  src={bakeryImages.boneCake}
                  alt="Dog birthday cake decorated with fresh strawberries, blueberries, and dog biscuits"
                  className="w-full h-64 sm:h-80 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <p>Try decorating with:</p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#A2672E]">
                <li>blueberries</li>
                <li>thin pieces of strawberry</li>
                <li>tiny dog biscuits</li>
                <li>grated carrot</li>
                <li>dog treats arranged around the edge</li>
                <li>a favourite biscuit placed on top</li>
              </ul>
              <p>
                For the birthday superstar, add a dog-safe birthday topper beside the cake and get your camera ready.
              </p>
              <p className="bg-[#FDF4F3] border border-rose-200 rounded-2xl p-4 text-sm text-stone-800">
                Just avoid decorations such as chocolate, sugary sprinkles, sweets and anything containing ingredients that are unsafe for dogs. Also remove candles, skewers, plastic decorations and toppers before your dog gets close enough to investigate.
              </p>
            </section>

            {/* Section 6: More Than Birthdays */}
            <section id="more-than-birthdays" className="space-y-4 pt-2 border-t border-[#EADBCC]/80">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C2723] font-display tracking-tight pt-4">
                More Than Birthdays: When to Make a Puppy Cake
              </h2>
              <p>
                Birthdays might be the obvious excuse, but devoted dog owners rarely need much encouragement to celebrate.
              </p>
              <p>A puppy cake can work beautifully for:</p>
              <div className="space-y-3 pt-1">
                <div className="bg-white p-4 rounded-2xl border border-[#EDE5D8]">
                  <h3 className="font-bold text-[#2C2723] text-sm">Gotcha days</h3>
                  <p className="text-sm text-stone-600 mt-1">
                    Celebrate the anniversary of the day your dog joined the family.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-[#EDE5D8]">
                  <h3 className="font-bold text-[#2C2723] text-sm">Adoption anniversaries</h3>
                  <p className="text-sm text-stone-600 mt-1">
                    Particularly meaningful when you do not know your rescue dog&apos;s actual birthday.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-[#EDE5D8]">
                  <h3 className="font-bold text-[#2C2723] text-sm">First birthdays</h3>
                  <p className="text-sm text-stone-600 mt-1">
                    An excellent excuse for ridiculous hats, excessive photographs and a tiny cake.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-[#EDE5D8]">
                  <h3 className="font-bold text-[#2C2723] text-sm">Dog parties</h3>
                  <p className="text-sm text-stone-600 mt-1">
                    Make individual pupcakes so every canine guest gets their own serving.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-[#EDE5D8]">
                  <h3 className="font-bold text-[#2C2723] text-sm">Milestones</h3>
                  <p className="text-sm text-stone-600 mt-1">
                    Finished puppy school? Recovered from a difficult period? Managed an entire week without stealing a sock? We are not judging what counts as an achievement.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 7: Closing */}
            <section id="conclusion" className="space-y-4 pt-2 border-t border-[#EADBCC]/80">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2C2723] font-display tracking-tight pt-4">
                A Cake Made for the Dog You Love
              </h2>
              <p>
                The best puppy cake does not need to look like it came from a professional bakery. It needs to be made with appropriate ingredients, served in a sensible portion and enjoyed by the dog you made it for.
              </p>
              <p>
                Start with a simple dog cake recipe, choose a safe frosting, add some dog-friendly cake decoration, and you have everything you need for a memorable birthday celebration.
              </p>
              <p className="font-semibold text-[#2C2723] text-lg">
                Because they might not understand birthdays, but they definitely understand cake.
              </p>
            </section>
          </div>

          {/* Right Rail: Table of Contents & Adelaide Bakery CTA */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Article Navigation */}
            <div className="bg-white rounded-3xl border border-[#EADBCC] p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                In This Guide
              </h3>
              <nav className="space-y-2.5 text-sm font-medium text-stone-700">
                {[
                  { id: 'good-puppy-cake', label: 'What Makes a Good Puppy Cake?' },
                  { id: 'ingredients-to-avoid', label: 'Ingredients to Keep Out' },
                  { id: 'easy-recipe', label: 'Easy Dog Cake Recipe' },
                  { id: 'safe-frosting', label: 'Safe Frosting: Skip the Sugar' },
                  { id: 'cake-decoration', label: 'Puppy Cake Decoration Ideas' },
                  { id: 'more-than-birthdays', label: 'More Than Birthdays' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="block w-full text-left hover:text-[#A2672E] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="pt-4 border-t border-[#F0EBE1]">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full py-2.5 px-4 bg-[#FAF7F2] hover:bg-[#EDE5D8] border border-[#E2D6C3] text-stone-800 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#A2672E]" />
                  <span>Print Recipe & Guide</span>
                </button>
              </div>
            </div>

            {/* Bakery Order Callout */}
            <div className="bg-[#2D5A43] text-white rounded-3xl p-6 space-y-4 shadow-sm">
              <span className="text-xs font-semibold text-emerald-200 block">
                Short on Baking Time in Adelaide?
              </span>
              <h3 className="text-xl font-extrabold font-display leading-snug">
                Let Our Adelaide Bakers Craft Your Pup’s Custom Cake
              </h3>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Choose your dog’s favourite South Australian meat base, lactose-free frosting, shape, and custom edible photo wafer—delivered chilled across Adelaide Metro.
              </p>
              <button
                type="button"
                onClick={() => onNavigateHome('customizer')}
                className="w-full py-3 px-4 bg-white hover:bg-[#FAF7F2] text-[#2C2723] text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Design a Custom Cake</span>
                <ArrowRight className="w-4 h-4 text-[#A2672E]" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};
