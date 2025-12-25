"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ibu Wati",
    title: "Owner, Batik Wati (UMKM)",
    image: "https://picsum.photos/seed/1/100/100",
    rating: 5,
    quote:
      "Sejak pakai Praktis.id, saya bisa handle ratusan chat pas lagi ada promo besar. Dulu kewalahan banget, sekarang pesanan naik 40% karena semua customer ke-handle cepat. Nggak perlu lembur lagi balas chat satu-satu sampai malam!",
  },
  {
    name: "Budi Santoso",
    title: "CEO, Kopi Nusantara (D2C Brand)",
    image: "https://picsum.photos/seed/2/100/100",
    rating: 5,
    quote:
      "Our FRT on WhatsApp dropped from 15 minutes to under 60 seconds. The AI handles all the 'cek resi' and stock questions, freeing up my team to focus on upselling and building relationships. The analytics also helped us realize our delivery to Bandung was always late.",
  },
  {
    name: "Rina Kartika",
    title: "Head of Digital Banking, Bank Maju",
    image: "https://picsum.photos/seed/3/100/100",
    rating: 5,
    quote:
      "Compliance was our biggest concern. Praktis.id's on-premise option and their understanding of OJK regulations were critical. We've automated 70% of our Tier-1 customer service inquiries securely, with a full audit trail for every interaction.",
  },
  {
    name: "Doni",
    title: "Dropshipper",
    image: "https://picsum.photos/seed/4/100/100",
    rating: 4,
    quote:
      "Buat dropshipper kayak saya, fast response itu kunci. Praktis.id bantu banget jawabin pertanyaan soal produk dan ongkir. Jadi bisa lebih fokus cari supplier dan promosi. Harganya juga masih masuk akal buat kantong.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-muted/40">
      <div className="container mx-auto">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <h2 className="text-4xl font-black tracking-tighter lg:text-5xl font-headline">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground font-light">
            Hear from businesses across Indonesia who have transformed their
            customer experience with Praktis.id.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4 h-full">
                  <Card className="h-full flex flex-col justify-between shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
                    <CardContent className="p-6 flex-grow">
                      <div className="flex items-center mb-4">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={48}
                          height={48}
                          className="rounded-full mr-4"
                        />
                        <div>
                          <p className="font-bold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {testimonial.title}
                          </p>
                        </div>
                      </div>
                      <div className="flex mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        ))}
                        {[...Array(5 - testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-200" />
                        ))}
                      </div>
                      <blockquote className="italic text-muted-foreground">
                        "{testimonial.quote}"
                      </blockquote>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 fill-black" />
          <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 fill-black" />
        </Carousel>
      </div>
    </section>
  );
}
