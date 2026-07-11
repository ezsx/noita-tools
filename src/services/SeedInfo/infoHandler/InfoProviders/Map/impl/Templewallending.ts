// data/scripts/biomes/temple_wall_ending.lua
import Base from "../Base";
class Templewallending extends Base {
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
    // LoadBackgroundSprite("data/biome_impl/temple/wall_background.png", x, y - 30, 35)
    this.LoadPixelScene(
      "data/biome_impl/temple/altar_top_ending.png",
      "data/biome_impl/temple/altar_top_visual.png",
      x,
      y - 40,
      "",
      true
    );
    this.LoadPixelScene("data/biome_impl/temple/solid.png", "", x, y - 40 + 300, "", true);
  }
  spawn_endportal(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
}
export default Templewallending;
