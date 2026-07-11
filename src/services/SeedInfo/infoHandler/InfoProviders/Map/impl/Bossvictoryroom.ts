// data/scripts/biomes/boss_victoryroom.lua
import Base from "../Base";
class Bossvictoryroom extends Base {
  chestLevel = 4;

  spawn_small_enemies(x: number, y: number) {}
  spawn_big_enemies(x: number, y: number) {}
  spawn_items(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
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
    this.LoadPixelScene("data/biome_impl/boss_victoryroom.png", "data/biome_impl/boss_victoryroom_visual.png", x, y, "data/biome_impl/boss_victoryroom_background.png", true);
  
  }
  spawn_sampo_spot(x: number, y: number) {
    this.warn(`$ TODO: AUTO_GEN not implemented for ${this.constructor.name}`);
  }
}
export default Bossvictoryroom;
