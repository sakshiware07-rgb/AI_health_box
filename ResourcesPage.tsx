import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { BookMarked, BookOpen, HeartPulse, Search } from "lucide-react";
import { motion } from "motion/react";
import React, { useMemo, useState } from "react";
import { useGetHealthArticles } from "../hooks/useQueries";

const FALLBACK_ARTICLES = [
  {
    title: "Understanding Fever: Causes, Symptoms & When to See a Doctor",
    description:
      "Fever is a common sign that your immune system is fighting infection. Learn what temperature ranges are concerning and how to manage it at home.",
    category: "General Health",
  },
  {
    title: "Dengue Fever: Prevention, Treatment and Warning Signs",
    description:
      "Dengue affects millions globally. Discover how to prevent mosquito bites, recognize severe dengue warning signs, and manage symptoms effectively.",
    category: "Infectious Disease",
  },
  {
    title: "Flu vs Cold: How to Tell the Difference",
    description:
      "Influenza and the common cold share symptoms but differ in severity and treatment. This guide helps you identify which condition you may have.",
    category: "Respiratory",
  },
  {
    title: "Staying Hydrated: Why Water Matters During Illness",
    description:
      "Adequate hydration is crucial when sick. Learn how much water to drink, signs of dehydration, and hydration tips for common illnesses.",
    category: "Wellness",
  },
  {
    title: "When to Go to the Emergency Room vs Urgent Care",
    description:
      "Knowing where to seek medical care can save lives. This guide explains which symptoms require immediate emergency attention.",
    category: "Emergency Care",
  },
  {
    title: "Building Immunity: Diet, Exercise & Sleep Habits",
    description:
      "A strong immune system is your best defense. Discover evidence-based lifestyle habits that keep your body resilient against illness.",
    category: "Preventive Health",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  "General Health": "bg-primary/10 text-primary border-primary/20",
  "Infectious Disease":
    "bg-destructive/10 text-destructive border-destructive/20",
  Respiratory: "bg-secondary/10 text-secondary border-secondary/20",
  Wellness: "bg-success/10 text-success border-success/20",
  "Emergency Care": "bg-warning/10 text-warning-foreground border-warning/20",
  "Preventive Health": "bg-accent text-accent-foreground border-border",
};

function categoryColor(cat: string) {
  return CATEGORY_COLORS[cat] ?? "bg-muted text-muted-foreground border-border";
}

export default function ResourcesPage() {
  const { data: articles, isLoading } = useGetHealthArticles();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const displayArticles =
    articles && articles.length > 0 ? articles : FALLBACK_ARTICLES;

  const categories = useMemo(
    () => Array.from(new Set(displayArticles.map((a) => a.category))),
    [displayArticles],
  );

  const filtered = useMemo(() => {
    let result = displayArticles;
    if (activeCategory)
      result = result.filter((a) => a.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q),
      );
    }
    return result;
  }, [displayArticles, activeCategory, search]);

  return (
    <main className="container mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
          <BookOpen className="w-7 h-7 text-primary-foreground" />
        </div>
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">
          Health <span className="text-gradient-medical">Resources</span>
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Curated health articles and guides to help you understand conditions,
          prevention, and wellness.
        </p>
      </motion.div>

      <div className="mb-8 space-y-4">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="resources.search_input"
          />
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            data-ocid="resources.tab"
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              !activeCategory
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/40"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() =>
                setActiveCategory(cat === activeCategory ? null : cat)
              }
              data-ocid="resources.tab"
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="resources.loading_state"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list
            <Card key={i} className="card-medical">
              <CardContent className="p-6 space-y-3">
                <Skeleton className="h-4 w-20 rounded-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16" data-ocid="resources.empty_state">
          <BookMarked className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-display font-semibold text-lg mb-2">
            No Articles Found
          </h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filter.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article, i) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              data-ocid={`resources.item.${i + 1}`}
            >
              <Card className="card-medical h-full hover:shadow-card-hover cursor-pointer group">
                <CardHeader className="pb-3">
                  <Badge
                    className={`w-fit text-xs mb-2 ${categoryColor(article.category)}`}
                  >
                    {article.category}
                  </Badge>
                  <CardTitle className="text-base leading-snug group-hover:text-primary transition-colors">
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {article.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-xs text-primary font-medium">
                    <HeartPulse className="w-3.5 h-3.5" />
                    Read Article
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
