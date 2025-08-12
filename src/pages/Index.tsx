import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { users, orders, Order } from "@/data/mock";

const Index = () => {
  const [query, setQuery] = useState("");
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) =>
      [u.name, u.email, u.phone].some((f) => f.toLowerCase().includes(q))
    );
  }, [query]);

  const userOrders = useMemo(() => {
    if (!selectedUserId) return [] as Order[];
    return orders.filter((o) => o.userId === selectedUserId).sort((a,b) => b.date.localeCompare(a.date));
  }, [selectedUserId]);

  const selectedUser = useMemo(() => users.find(u => u.id === selectedUserId) || null, [selectedUserId]);

  return (
    <div className="min-h-screen hero-surface">
      <header className="container py-14">
        <div className="rounded-2xl p-8 md:p-12 elevated bg-background/60 backdrop-blur">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            eCommerce Order Viewer
          </h1>
          <p className="text-muted-foreground mt-3 max-w-2xl">
            Search for a user, view their orders, and inspect all items in any order.
          </p>
        </div>
      </header>

      <main className="container pb-20">
        <section aria-labelledby="search" className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle id="search">Search Users</CardTitle>
              <CardDescription>Filter by name, email, or phone.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type to search..."
                aria-label="Search users"
              />
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Results</CardTitle>
              <CardDescription>
                {filteredUsers.length} user{filteredUsers.length !== 1 ? "s" : ""} found
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((u) => (
                      <TableRow key={u.id} className="hover:bg-accent cursor-pointer" onClick={() => setSelectedUserId(u.id)}>
                        <TableCell className="font-medium">{u.name}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>{u.phone}</TableCell>
                        <TableCell className="text-right">
                          <Button size="sm" variant={selectedUserId === u.id ? "default" : "secondary"} onClick={(e) => { e.stopPropagation(); setSelectedUserId(u.id); }}>
                            View orders
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </section>

        {selectedUser && (
          <section aria-labelledby="orders" className="mt-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 id="orders" className="text-2xl font-semibold tracking-tight">{selectedUser.name}'s Orders</h2>
                <p className="text-muted-foreground">{selectedUser.email} • {selectedUser.phone}</p>
              </div>
              <Button variant="secondary" onClick={() => setSelectedUserId(null)}>Clear selection</Button>
            </div>
            <Separator className="my-4" />
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order #</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="text-right">Items</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userOrders.map((o) => (
                    <TableRow key={o.id} className="hover:bg-accent/60">
                      <TableCell className="font-medium">{o.number}</TableCell>
                      <TableCell>{new Date(o.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={o.status === 'Delivered' ? 'default' : o.status === 'Shipped' ? 'secondary' : 'outline'}>{o.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">${o.total.toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                        <Dialog onOpenChange={(open) => !open && setSelectedOrder(null)}>
                          <DialogTrigger asChild>
                            <Button size="sm" onClick={() => setSelectedOrder(o)}>View items</Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Items in {o.number}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              {o.items.map((it) => (
                                <div key={it.id} className="flex items-center justify-between rounded-md border p-3">
                                  <div>
                                    <p className="font-medium">{it.name}</p>
                                    <p className="text-sm text-muted-foreground">Qty: {it.qty}</p>
                                  </div>
                                  <p className="font-semibold">${(it.price * it.qty).toFixed(2)}</p>
                                </div>
                              ))}
                              <Separator />
                              <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Order total</span>
                                <span className="text-lg font-bold">${o.total.toFixed(2)}</span>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>
        )}

        {/* Structured data for SEO */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'eCommerce Order Viewer',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description: 'Search users, view orders, and inspect items.'
        }) }} />
      </main>
    </div>
  );
};

export default Index;
