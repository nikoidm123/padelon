interface LocationCardProps {
  name: string
  address: string
  phone: string
}

export function LocationCard({ name, address, phone }: LocationCardProps) {
  return (
    <div className="p-4 border rounded-lg">
      <h4 className="font-semibold">{name}</h4>
      <p className="text-muted-foreground">{address}</p>
      <p className="text-muted-foreground">{phone}</p>
    </div>
  )
}