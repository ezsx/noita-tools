// data/scripts/biomes/orbrooms/orbroom_07.lua
import Base from "../Base";
class Orbroom07 extends Base {
  chestLevel = 3;

  spawn_small_enemies(x: number, y: number) {}
  spawn_big_enemies(x: number, y: number) {}
  spawn_items(x: number, y: number) {}
  spawn_props(x: number, y: number) {}
  spawn_props2(x: number, y: number) {}
  spawn_props3(x: number, y: number) {}
  spawn_lamp(x: number, y: number) {}
  load_pixel_scene(x: number, y: number) {}
  load_pixel_scene2(x: number, y: number) {}
  spawn_unique_enemy(x: number, y: number) {}
  spawn_unique_enemy2(x: number, y: number) {}
  spawn_unique_enemy3(x: number, y: number) {}
  spawn_ghostlamp(x: number, y: number) {}
  spawn_candles(x: number, y: number) {}
  spawn_potions(x: number, y: number) {}
  spawn_wands(x: number, y: number) {}
  spawn_end_portal(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
  spawn_orb(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
  spawn_perk(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
  spawn_all_perks(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
  init(x: number, y: number) {
    this.LoadPixelScene("data/biome_impl/orbroom.png", "data/biome_impl/orbroom_visual.png", x, y, "data/biome_impl/orbroom_background.png", true);
    // EntityLoad("data/entities/misc/orb_07_pitcheck_b.xml", ...) is runtime logic-only.
  
  }
}
export default Orbroom07;
