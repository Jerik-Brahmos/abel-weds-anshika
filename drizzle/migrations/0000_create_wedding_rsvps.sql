CREATE TABLE public.wedding_rsvps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name text NOT NULL,
  guest_count integer NOT NULL CHECK (guest_count > 0),
  attendance text NOT NULL CHECK (attendance IN ('accept', 'decline')),
  blessing_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT wedding_rsvps_guest_name_length CHECK (char_length(btrim(guest_name)) BETWEEN 2 AND 120),
  CONSTRAINT wedding_rsvps_blessing_message_length CHECK (blessing_message IS NULL OR char_length(blessing_message) <= 1000)
);
GRANT INSERT ON public.wedding_rsvps TO anon, authenticated;
GRANT ALL ON public.wedding_rsvps TO service_role;
ALTER TABLE public.wedding_rsvps ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Guests can submit valid RSVPs"
  ON public.wedding_rsvps
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(btrim(guest_name)) BETWEEN 2 AND 120
    AND guest_count > 0
    AND attendance IN ('accept', 'decline')
    AND (blessing_message IS NULL OR char_length(blessing_message) <= 1000)
  );