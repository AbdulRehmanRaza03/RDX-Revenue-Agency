/**
 * High-resolution photography from Pexels (free to use under the Pexels
 * license, no attribution required). Served through next/image, which
 * resizes and compresses each photo for the visitor's screen.
 */
export const pexels = (id: number, w = 2400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const photos = {
  /** Team in a bright modern office reviewing growth charts on a screen. */
  hero: pexels(39204830),
  /** Business partners closing a deal with a handshake across a table. */
  dealHandshake: pexels(5668512),
  /** Close-up handshake, light background. */
  handshake: pexels(33175648),
  /** Software startup team working together at a computer. */
  softwareTeam: pexels(6804084),
  /** Sales development rep on a call with a headset. */
  sdrCall: pexels(8191967),
  /** Analyst reviewing a campaign dashboard on a laptop. */
  analytics: pexels(7109243),
  /** Team collaborating around a desk with documents. */
  teamDesk: pexels(7640435),
};
