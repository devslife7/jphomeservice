import AnimateOnScroll from "@/components/ui/AnimateOnScroll"

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "10+", label: "Years Experience" },
  { value: "100%", label: "Satisfaction Rate" },
  { value: "3", label: "Service Areas" },
]

export default function Stats() {
  return (
    <AnimateOnScroll as="dl" stagger className="site-container company-stats">
      {stats.map(({ value, label }) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </AnimateOnScroll>
  )
}
